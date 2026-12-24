require_relative "update-citations"

previous = {
  "profile" => "example", "annual" => [{"year" => 2025, "count" => 4}],
  "papers" => {"a" => {"id" => "paperA", "count" => 4}, "b" => {"id" => "paperB", "count" => nil}}
}
html = <<~HTML
  <div id="gsc_prf_in">Jinhu Qi</div>
  <table id="gsc_rsb_st">
    <tr><td class="gsc_rsb_std">18</td><td class="gsc_rsb_std">16</td></tr>
    <tr><td class="gsc_rsb_std">2</td></tr>
    <tr><td class="gsc_rsb_std">1</td></tr>
  </table>
  <span class="gsc_g_t">2025</span><span class="gsc_g_t">2026</span>
  <a class="gsc_g_a"><span>4</span></a><a class="gsc_g_a"><span>12</span></a>
  <table><tbody id="gsc_a_b">
    <tr class="gsc_a_tr"><td><a class="gsc_a_at" href="?citation_for_view=example%3ApaperB">B</a><a class="gsc_a_ac"></a></td></tr>
    <tr class="gsc_a_tr"><td><a class="gsc_a_at" href="?citation_for_view=example:paperA">A</a><a class="gsc_a_ac">10</a></td></tr>
  </tbody></table>
HTML
result = Scholar.parse(html, previous, Date.new(2026, 12, 24))
raise unless result["annual"].last["count"] == 12 && result["total"] == 18
raise unless result["papers"]["a"]["count"] == 10 && result["papers"]["b"]["count"].nil?
raise unless Scholar.parse(html.sub('class="gsc_a_ac"></a>', 'class="gsc_a_ac">0</a>'), previous)["papers"]["b"]["count"] == 0
["captcha", html.sub("Jinhu Qi", "Another Author"), html.sub("paperB", "other"),
 html.sub("gsc_g_t", "unknown"), html.sub(">10</a>", "></a>")].each do |incomplete|
  begin
    Scholar.parse(incomplete, previous)
  rescue RuntimeError, KeyError
    next
  end
  raise "Invalid snapshot accepted"
end
puts "Scholar parsing, stable IDs, separate annual totals and invalid-page rejection passed."
