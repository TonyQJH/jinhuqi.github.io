# Print the same Jekyll CV visitors see, with embedded fonts and live links.
require "base64"
require "fileutils"
require "jekyll"
require "nokogiri"
require "tmpdir"

Dir.chdir(File.expand_path("..", __dir__))
ENV["JEKYLL_ENV"] = "production"
chrome = ENV.fetch("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
abort "Set CHROME to a Chrome or Chromium executable." unless File.executable?(chrome)

Dir.mktmpdir("jinhu-cv-") do |dir|
  site_dir = File.join(dir, "site")
  config = Jekyll.configuration("baseurl" => "", "destination" => site_dir,
                                 "disable_disk_cache" => true, "strict_front_matter" => true)
  Jekyll::Site.new(config).process
  doc = Nokogiri::HTML5(File.read(File.join(site_dir, "cv/index.html")))
  abort "A selected paper could not be resolved." if doc.at_css('.cv-paper a[href=""]')
  doc.css("script, link, .site-header, .site-footer, .skip, .cv-download, .cv h3 img").remove
  doc.css('a[href^="/"]').each { |link| link["href"] = config.fetch("primary_url") + link["href"] }

  # Render without a server, CDN requests or font-loading races.
  css = %w[main cv].map { |name| File.read("#{site_dir}/assets/css/#{name}.css") }.join("\n")
  css.gsub!(%r{url\("\.\./fonts/([\w-]+\.woff2)"\)}) do
    data = File.binread(File.join(site_dir, "assets/fonts", Regexp.last_match(1)))
    "url(data:font/woff2;base64,#{Base64.strict_encode64(data)})"
  end
  style = doc.create_element("style")
  style.content = css
  doc.at_css("head").add_child(style)
  html = File.join(dir, "cv.html")
  pdf = File.join(dir, "cv.pdf")
  File.write(html, doc.to_html)
  ok = system(chrome, "--headless", "--no-first-run", "--disable-background-networking", "--log-level=3",
              "--user-data-dir=#{dir}/profile", "--no-pdf-header-footer",
              "--print-to-pdf=#{pdf}", "file://#{html}")
  abort "Chrome did not produce a CV." unless ok && File.size?(pdf)
  FileUtils.cp(pdf, "files/Jinhu_Qi_CV.pdf")
end
