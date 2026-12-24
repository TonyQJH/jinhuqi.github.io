require "date"
require "json"
require "net/http"
require "nokogiri"

# Never infer missing counts from the profile total or from an article's age.
module Scholar
  module_function

  def number(value)
    text = value.to_s.strip.delete(",")
    raise "Unexpected citation count" unless text.match?(/\A\d+\z/)
    text.to_i
  end

  def validate(previous, stats, years, counts, date)
    total, h_index, i10_index = stats
    raise "Inconsistent metrics" unless total.positive? && total >= [h_index**2, 10*i10_index].max
    expected_years = previous.fetch("annual").map { |entry| entry.fetch("year") }
    raise "Incomplete annual data" unless years.any? && years.size == counts.size &&
      years == years.uniq.sort && (expected_years - years).empty? && years.last <= date.year &&
      counts.max <= total
    previous.merge(
      "as_of" => date.iso8601, "total" => total, "h_index" => h_index, "i10_index" => i10_index,
      "annual" => years.zip(counts).map { |y, n| { "year" => y, "count" => n } }
    )
  end

  # The public alphaXiv profile exposes an aggregate series and the source
  # timestamp, but not a complete set of Scholar article IDs. Do not mix them.
  def public_snapshot(body, previous, today = Date.today)
    doc = Nokogiri::HTML5(body)
    identity = doc.css('a[href*="scholar.google.com/citations"]').any? do |link|
      uri = URI(link["href"])
      uri.host == "scholar.google.com" && URI.decode_www_form(uri.query.to_s).to_h["user"] == previous.fetch("profile")
    end
    raise "Unexpected public author page" unless identity && doc.at_css("title")&.text&.include?("Jinhu Qi")

    # Treat the serialized public fields as text. Never execute remote scripts.
    metrics = body.scan(/citations:(\d+),hIndex:(\d+),followerCount:\d+,i10Index:(\d+)/)
    series = body.scan(/citationsPerYear:([^<]{1,2048}?),scholarLastScrapedAt:"(\d{4}-\d\d-\d\d)T/)
    raise "Missing or ambiguous profile metrics" unless metrics.one? && series.one?
    raw, timestamp = series.first
    date = Date.iso8601(timestamp)
    raise "Unexpected future date" if date > today
    return previous if date <= Date.iso8601(previous.fetch("as_of"))

    pairs = raw.scan(/\{year:(\d{4}),value:(\d+)\}/).map { |year, value| [number(year), number(value)] }
    raise "Incomplete year series" if pairs.empty? || raw.scan("year:").size != pairs.size
    years, counts = pairs.transpose
    validate(previous, metrics.first.map { |v| number(v) }, years, counts, date).merge("source" => "alphaXiv")
  end

  # For a full per-paper update, pass a saved public Google Scholar page.
  def parse(body, previous, today = Date.today)
    doc = Nokogiri::HTML5(body)
    raise "Unexpected or unavailable Scholar profile" unless doc.at_css("#gsc_prf_in")&.text&.strip == "Jinhu Qi"
    stats = doc.css("#gsc_rsb_st tr").filter_map { |row| row.at_css("td.gsc_rsb_std")&.text }
    raise "Incomplete metrics" unless stats.size == 3
    years = doc.css(".gsc_g_t").map { |node| number(node.text) }
    counts = doc.css(".gsc_g_a").map { |node| number(node.text) }
    summary = validate(previous, stats.map { |v| number(v) }, years, counts, today)

    rows = {}
    doc.css("#gsc_a_b .gsc_a_tr").each do |row|
      url = row.at_css(".gsc_a_at")&.[]("href")
      next unless url
      query = URI.decode_www_form(url.partition("?").last).to_h
      author, id = query.fetch("citation_for_view", "").split(":", 2)
      next unless author == previous.fetch("profile") && id
      cell = row.at_css(".gsc_a_ac")
      next unless cell
      text = cell.text.strip
      rows[id] = text.empty? ? nil : number(text)
    end
    papers = previous.fetch("papers").transform_values do |paper|
      citations = rows.fetch(paper.fetch("id")) { raise "Missing paper #{paper.fetch('id')}; check for a merged record" }
      raise "Previously reported count is missing" if paper["count"] && citations.nil?
      paper.merge("count" => citations)
    end
    summary.merge("source" => "Google Scholar", "papers_as_of" => today.iso8601, "papers" => papers)
  end
end

if $PROGRAM_NAME == __FILE__
  path = File.expand_path("../_data/citations.json", __dir__)
  previous = JSON.parse(File.read(path))
  if ARGV.length == 1
    updated = Scholar.parse(File.read(ARGV.first), previous)
  else
    abort "Usage: update-citations.rb [saved-scholar-page.html]" unless ARGV.empty?
    url = URI("https://www.alphaxiv.org/@jinhu-qi")
    response = Net::HTTP.start(url.host, url.port, use_ssl: true, open_timeout: 10, read_timeout: 20) do |http|
      http.max_retries = 0
      http.get(url.request_uri)
    end
    abort "alphaXiv returned #{response.code}; retaining the last snapshot." unless response.is_a?(Net::HTTPSuccess)
    updated = Scholar.public_snapshot(response.body, previous)
  end
  puts "No newer snapshot; retaining the current data." if updated == previous
  puts "#{updated['source']} · #{updated['as_of']}: #{updated['total']} citations; article counts as of #{updated['papers_as_of']}"
  File.write(path, JSON.pretty_generate(updated) + "\n") if updated != previous
end
