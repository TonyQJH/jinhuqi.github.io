# Build the user site from this repository without publishing source or unrelated files.
# The project site's normal GitHub Pages build still uses _config.yml as-is.
require "jekyll"

Dir.chdir(File.expand_path("..", __dir__))
owner = ARGV.fetch(0, "TonyQJH")
abort "Usage: build-root.rb [TonyQJH|jinhuqi]" unless %w[TonyQJH jinhuqi].include?(owner)
host = "#{owner.downcase}.github.io"
destination = "local/#{host}"
abort "Clone #{owner}/#{host} into #{destination} first." unless File.directory?("#{destination}/.git")
abort "The output checkout has uncommitted changes." unless `git -C #{destination} status --porcelain`.empty? && $?.success?

ENV["JEKYLL_ENV"] = "production"
config = Jekyll.configuration(
  "url" => "https://#{host}",
  "baseurl" => "",
  "destination" => destination,
  "strict_front_matter" => true,
  "disable_disk_cache" => true
)

Jekyll::Hooks.register :site, :post_render do |site|
  html = (site.pages + site.documents).map(&:output).join
  downloads = %w[files/Jinhu_Qi_CV.pdf files/Jinhu_Qi_Research_Statement.pdf]
  site.static_files.select! do |file|
    path = file.relative_path.delete_prefix("/")
    path.start_with?("assets/") || downloads.include?(path) ||
      (path.start_with?("images/") && html.include?("/#{path}"))
  end
end

Jekyll::Site.new(config).process
File.write("#{destination}/.nojekyll", "")
File.write("#{destination}/README.md", <<~README)
  # Jinhu Qi · 齐金虎

  Published copy of [my academic homepage](https://#{host}/).
  The [Jekyll source and publishing instructions](https://github.com/TonyQJH/jinhuqi.github.io) live in the project repository.
README
