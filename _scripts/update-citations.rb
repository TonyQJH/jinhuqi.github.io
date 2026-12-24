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

  def parse(body, previous, today = Date.today)
    doc = Nokogiri::HTML5(body)
    raise "Unexpected or unavailable Scholar profile" unless doc.at_css("#gsc_prf_in")&.text&.strip == "Jinhu Qi"
    stats = doc.css("#gsc_rsb_st tr").filter_map { |row| row.at_css("td.gsc_rsb_std")&.text }
    raise "Incomplete metrics" unless stats.size == 3
    total, h_index, i10_index = stats.map { |v| number(v) }
    raise "Inconsistent metrics" unless total.positive? && total >= [h_index**2, 10*i10_index].max

    years = doc.css(".gsc_g_t").map { |node| number(node.text) }
    counts = doc.css(".gsc_g_a").map { |node| number(node.text) }
    expected_years = previous.fetch("annual").map { |entry| entry.fetch("year") }
    raise "Incomplete annual data" unless years.size == counts.size &&
      years == years.uniq.sort && (expected_years - years).empty? && years.last <= today.year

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
    previous.merge(
      "as_of" => today.iso8601, "total" => total, "h_index" => h_index, "i10_index" => i10_index,
      "annual" => years.zip(counts).map { |y, n| { "year" => y, "count" => n } }, "papers" => papers
    )
  end
end

if $PROGRAM_NAME == __FILE__
  path = File.expand_path("../_data/citations.json", __dir__)
  previous = JSON.parse(File.read(path))
  url = URI("https://scholar.google.com/citations")
  url.query = URI.encode_www_form(user: previous.fetch("profile"), hl: "en", pagesize: 100)
  response = Net::HTTP.start(url.host, url.port, use_ssl: true, open_timeout: 10, read_timeout: 20) do |http|
    http.max_retries = 0
    http.get(url.request_uri)
  end
  abort "Scholar returned #{response.code}; retaining the last snapshot." unless response.is_a?(Net::HTTPSuccess)
  updated = Scholar.parse(response.body, previous)
  puts "#{updated['as_of']}: #{updated['total']} citations; #{updated['papers'].size} papers matched"
  File.write(path, JSON.pretty_generate(updated) + "\n") if updated != previous
end
