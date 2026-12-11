# 名称：tusbneo_island_search（攻略wiki の検索で、島の説明を作り直す）
# 使い方：ruby -Eutf-8:utf-8 source/tool/tusbneo_island_search.rb
#   _data/tusbneo_islands.yml・tusbneo_island_notes.yml・tusbneo_island_data.yml から、search_index.js の島（area_*.html#i…）の説明だけを書き直す。何度実行してもよい。
require 'cgi'; require 'yaml'; require 'json'
Dir.chdir(File.join(__dir__, '..', '..'))
load_yml = ->(n) { YAML.load_file("_data/tusbneo_#{n}.yml") }
islands, data, notes = %w[islands island_data island_notes].map(&load_yml)
file = 'source/page/tusbneo/search_index.js'
src = File.binread(file).force_encoding('UTF-8'); tail = src[/;\s*\z/]
list = JSON.parse(src.sub(/\Avar SI=/, '').sub(/;\s*\z/, ''))
area = {}; islands.each_value { |v| v['islands'].each { |x| area[x['id'].to_s] = [v['name'], x] } }
done = 0
list.each do |e|
  next unless e['u'] =~ /\Aarea_\w+\.html#i(\d+)\z/ && area[$1]
  id = $1; name, x = area[id]; d = data[id]
  mobs = ((d['e'] || []) + (d['m'] || []).flat_map { |g| g['a'] }).map { |m| CGI.unescapeHTML(m[0].gsub(/<[^>]+>/, '')) }.uniq.first(14)
  e['d'] = "#{name}の攻略対象。#{x['desc']}#{notes[id]['c']}#{mobs.empty? ? '' : "敵：#{mobs.join('・')}。"}"; done += 1
end
File.binwrite(file, 'var SI=[' + list.map { |e| '{' + e.map { |k, v| "#{JSON.generate(k)}: #{JSON.generate(v)}" }.join(', ') + '}' }.join(', ') + ']' + tail)
puts "島 #{done}／#{area.size}"
