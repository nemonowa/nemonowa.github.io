---
layout: article
color: "#E5C44C"
subtitle: "§8= §6記録面§8に§b光§8の§d絵§8を焼く§8 ="
title: "Disc Image Studio でDVD-Rに絵を焼く【PowerShell 1行・仕組みの解説・MMDキャラ応用】"
description: "DVD-Rの記録面に絵を焼くフリーソフト Disc Image Studio（DIS）を、PowerShell の1行で取得からISO作成・8倍速の書き込みまで自動で行う方法。中で動くコマンドを1つずつ解説し、16倍速の失敗やQRのコツなどの注意点、MMDのキャラを毎回同じポーズで書き出す応用まで載せています。"
keywords: "Disc Image Studio,DiscImageStudio,DIS,DVD-R,記録面,絵を焼く,ディスクアート,LightScribe,DiscT@2,CLI,QRコード,星図,MMD,Blender"
og_title: "Disc Image Studio でDVD-Rに絵を焼く：PowerShell 1行で全部"
og_description: "1行貼って Enter で焼ける。中のコマンドの解説と、MMDのキャラを焼く応用まで。"
image: https://nemonowa.github.io/source/asset/jpg/disc-disc4.jpg
crumb: "NEXUS ／ 記録 ／ ディスクアート"
heading: "Disc Image Studio でDVD-Rに絵を焼く【PowerShell 1行・仕組みの解説・MMDキャラ応用】"
date: 2026-12-07
author: nemo
tags: ["Disc Image Studio", "DVD-R", "PowerShell", "MMD", "Blender"]
css: disc-art
js: disc-art
ld: >-
  {"@context":"https://schema.org","@graph":[ {"@type":"Article","headline":"Disc Image Studio でDVD-Rに絵を焼く【PowerShell 1行・仕組みの解説・MMDキャラ応用】","datePublished":"2026-12-07","author":{"@type":"Person","name":"nemo"},"publisher":{"@type":"Organization","name":"SoraFlete"},"inLanguage":"ja","about":["Disc Image Studio","DVD-R","ディスクアート"]}, {"@type":"HowTo","name":"Disc Image Studio のCLIでDVD-Rの記録面に絵を焼く","totalTime":"PT30M","supply":[{"@type":"HowToSupply","name":"DVD-R 4.7GB"}],"tool":[{"@type":"HowToTool","name":"DVDドライブ"},{"@type":"HowToTool","name":"Disc Image Studio v1.8.0"}], "step":[{"@type":"HowToStep","name":"空のDVD-Rを入れてPowerShellに1行貼る","text":"disc-burner のワンライナーを貼る。ドライブと空のディスクを確かめ、Disc Image Studio が無ければ聞いてから取得しSHA256を照合する。"}, {"@type":"HowToStep","name":"焼く絵を選ぶ","text":"Enterで既定のデザイン（文字・星図・QR）、画像のパスでその画像。solveでISOを作る。約15秒。"}, {"@type":"HowToStep","name":"8倍速で焼く","text":"16倍速は途中で失敗しやすい。8倍速で1枚約8分。"}]}, {"@type":"FAQPage","mainEntity":[ {"@type":"Question","name":"Disc Image Studio は16倍速で焼ける？","acceptedAnswer":{"@type":"Answer","text":"手元の環境（ASUS DRW-24D5MT）では16倍速は3回とも途中で書き込みエラーになり、外周が書けず絵もずれた。8倍速では毎回最後まで焼けた。"}}, {"@type":"Question","name":"線画（輪郭線だけの絵）は綺麗に出る？","acceptedAnswer":{"@type":"Answer","text":"細い線は網点になる段階で途切れ、ディスクの上では読めなかった。カラーの絵をグレーにして網点にした方が、顔の表情まで残った。"}}, {"@type":"Question","name":"記録面に焼いたQRコードはスマホで読める？","acceptedAnswer":{"@type":"Answer","text":"読める。バージョン2・誤り訂正L（25×25）、幅16mm、白黒反転（暗い地に明るい点）で、白い余白を付けずに焼いたものがスマホで読めた。"}}, {"@type":"Question","name":"Disc Image Studio で焼いたディスクにデータも入れられる？","acceptedAnswer":{"@type":"Answer","text":"入れられる。GUI の「ディスクに収録するファイル」でフォルダーを選ぶと、データを内周か外周に置き、残りに絵を描く（公式 README の「ディスク同梱ファイル」）。disc-burner は全面を絵に使うのでデータは入らない。"}}]} ]}
---

{% raw %}
<div class="gallery" id="g" tabindex="0" aria-label="焼き上がったディスクの写真">
  <figure><img src="/source/asset/jpg/disc-disc4.jpg" alt="Disc Image Studioで焼いたDVD-R。顔の寄りと星図とQRコード" loading="lazy"><figcaption>角度で金色に。下にQR</figcaption></figure>
  <figure><img src="/source/asset/jpg/disc-disc1.jpg" alt="DVD-Rの記録面に焼いた顔のイラストとQRコード" loading="lazy"><figcaption>別の<span class="mc-gold">1枚</span>。下にQR</figcaption></figure>
  <figure><img src="/source/asset/jpg/disc-disc2.jpg" alt="DVD-Rの記録面に焼いたDISCの文字と全身と星座線" loading="lazy"><figcaption>左に中抜きの文字、右に全身、奥に星座の線</figcaption></figure>
  <figure><img src="/source/asset/jpg/disc-disc3.jpg" alt="緑に光る全身と、赤から緑へ色が流れる星図" loading="lazy"><figcaption>同じ配置でキャラを替えた版。星図の色が流れる</figcaption></figure>
</div>

<div class="gnav"><button type="button" id="prev" aria-label="前の写真">‹</button><button type="button" id="next" aria-label="次の写真">›</button></div>

<nav class="toc" aria-label="目次"><b>目次</b>
  <ol>
    <li><a href="#what"><span class="mc-aqua mc-bold">Disc Image Studio</span> とは（<span class="mc-gold">30秒</span>で）</a></li>
    <li><a href="#prep">準備編</a>：<a href="#oneliner">作成フローチャート</a>／<a href="#one">一行で解決！</a>／<a href="#look">実際の見た目</a>／<a href="#layout">既定のデザインと、星図の作り方</a></li>
    <li><a href="#advanced">応用編</a>：配置を自分で組む／<span class="mc-aqua mc-bold">MMD</span> のキャラ</li>
    <li><a href="#ref">参考・クレジット</a></li>
  </ol>
</nav>

<section id="what" markdown="1">

## Disc Image Studio とは（30秒で）

<span class="mc-light_purple mc-bold">DVD-R</span> や <span class="mc-light_purple mc-bold">CD-R</span> の**記録面（裏の銀色の面）**に、絵を浮かび上がらせるフリーソフトです。ラベル面に印刷する <span class="mc-aqua mc-bold">LightScribe</span> や、専用ドライブが要る <span class="mc-aqua mc-bold">DiscT@2</span> とは違い、普通のドライブで普通に焼くだけ。焼いた所と焼いていない所の反射の差で絵を描きます。

仕組みは「画像の白黒を、ディスクのどの位置に何を書くかに読み替えたISOを作る」こと。ディスクの溝は渦巻きなので、ディスクごとに**溝の始まりの半径と間隔（ピッチ）**を合わせるキャリブレーションが要ります。ここの手順は、れれれp さんの [L3Project の解説記事](https://l3project.com/doujin/disc-image-studio/)が写真つきで丁寧なので、そちらを見てください。この記事は、合わせ終わった値を使って<span class="mc-gold">1行</span>のコマンドで焼く方法と、そのコマンドの中で何が動いているかを書きます。

</section>

準備編
{:.part #prep}

<section id="oneliner" markdown="1">

## 作成フローチャート

<figure class="flow"><svg viewBox="0 0 640 474" role="img" aria-label="disc-burner の流れ：ハードウェア準備、ソフトウェア準備、素材作成、書き込み開始、完成の順に進む。問題があればその場で聞いて止まる。">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g font-family="inherit" fill="currentColor"><rect x="60" y="10" width="300" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="210" y="37" text-anchor="middle" font-size="14">空の DVD-R を入れて1行貼る</text><line x1="210" y1="54" x2="210" y2="78" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s1" class="fl"><rect x="60" y="80" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="104" text-anchor="middle" font-size="14">1. ハードウェア準備</text><text x="210" y="122" text-anchor="middle" font-size="12" fill="var(--dim)">ドライブと空の DVD-R</text></a><rect x="410" y="80" width="200" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/><text x="510" y="104" text-anchor="middle" font-size="14">入れ替えて Enter</text><text x="510" y="122" text-anchor="middle" font-size="12" fill="var(--dim)">無い・使用済み</text><line x1="360" y1="100" x2="408" y2="100" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><line x1="410" y1="122" x2="362" y2="122" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><line x1="210" y1="136" x2="210" y2="160" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><text x="218" y="153" font-size="12" fill="var(--dim)" text-anchor="start">空の DVD-R</text><a href="#s2" class="fl"><rect x="60" y="162" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="186" text-anchor="middle" font-size="14">2. ソフトウェア準備</text><text x="210" y="204" text-anchor="middle" font-size="12" fill="var(--dim)">Disc Image Studio</text></a><rect x="410" y="162" width="200" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/><text x="510" y="186" text-anchor="middle" font-size="14">取ってよいか聞く</text><text x="510" y="204" text-anchor="middle" font-size="12" fill="var(--dim)">Enter で取得・SHA256 照合</text><line x1="360" y1="182" x2="408" y2="182" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><text x="384" y="176" font-size="12" fill="var(--dim)" text-anchor="middle">無い</text><line x1="410" y1="206" x2="362" y2="206" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><line x1="210" y1="218" x2="210" y2="242" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s3" class="fl"><rect x="60" y="244" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="268" text-anchor="middle" font-size="14">3. 素材作成</text><text x="210" y="286" text-anchor="middle" font-size="12" fill="var(--dim)">絵を選んで ISO にする</text></a><rect x="410" y="244" width="200" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/><text x="510" y="268" text-anchor="middle" font-size="14">画像のパスを入れる</text><text x="510" y="286" text-anchor="middle" font-size="12" fill="var(--dim)">4000×4000 のグレーに</text><line x1="360" y1="272" x2="408" y2="272" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><line x1="210" y1="300" x2="210" y2="324" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><text x="218" y="317" font-size="12" fill="var(--dim)" text-anchor="start">Enter</text><line x1="410" y1="290" x2="362" y2="290" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s5" class="fl"><rect x="60" y="326" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="350" text-anchor="middle" font-size="14">4. 書き込み開始！</text><text x="210" y="368" text-anchor="middle" font-size="12" fill="var(--dim)">8倍速・約8分</text></a><line x1="210" y1="382" x2="210" y2="406" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s6" class="fl"><rect x="60" y="408" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="432" text-anchor="middle" font-size="14">5. 完成！！！</text><text x="210" y="450" text-anchor="middle" font-size="12" fill="var(--dim)">取り出し・ISO を消すか聞く</text></a></g></svg>
<figcaption><span class="mc-aqua mc-bold">disc-burner</span> の流れ。四角を押すとその手順へ飛ぶ。左の列を Enter で進み、右の点線の所だけ手を動かす。</figcaption></figure>

空の <span class="mc-light_purple mc-bold">DVD-R</span> に絵を焼くまでに、やることは上の図の5つです。ドライブを確かめて、ソフトを入れて、絵を ISO にして、速度を決めて焼く。

## 一行で解決！ {#one}

<div class="codebox"><button class="copy" type="button" data-for="k1">Copy</button>
<pre id="k1">&amp; ([scriptblock]::Create((irm https://raw.githubusercontent.com/nemonowa/disc-burner/main/burn-disc.ps1)))</pre></div>

<details class="src"><summary>burn-disc.ps1 の全文を見る（記事では順を追って説明しています）</summary>
  <div class="codebox"><button class="copy" type="button" data-for="kps">Copy</button>
<pre id="kps">&lt;#
disc-burner：DVD-R の記録面に絵を焼くウィザード（Windows。基本は Enter を押していくだけ）
  1. ハードウェアの確認：DVD ドライブと空の DVD-R。無ければ知らせて待つ
  2. ソフトウェアの確認：Disc Image Studio。無ければダウンロードしてよいか聞く（SHA256 を確かめる）
  3. 何を焼くか：Enter で既定のデザイン、画像のパスを入れればその画像
  → ISO を作って 8倍速で焼く
Windows に最初から入っている物（PowerShell・.NET・IMAPI2）だけで動く。Python などは要らない。
ワンライナー：
  &amp; ([scriptblock]::Create((irm https://raw.githubusercontent.com/nemonowa/disc-burner/main/burn-disc.ps1)))
#&gt;
param([string]$Image, [string]$Preset, [int]$Speed = 8, [switch]$NoBurn, [switch]$Yes)
$ErrorActionPreference = "Stop"
$Repo = "nemonowa/disc-burner"; $Raw = "https://raw.githubusercontent.com/$Repo/main"
$DisVer = "v1.8.0"; $DisName = "DiscImageStudio-$DisVer-win-x64.exe"
$Work = Join-Path $env:LOCALAPPDATA "disc-burner"; New-Item -ItemType Directory -Force $Work | Out-Null
$Here = if ($PSScriptRoot -and (Test-Path (Join-Path $PSScriptRoot "assets"))) { $PSScriptRoot } else { $null }

function Say($t, $c = "Gray") { Write-Host $t -ForegroundColor $c }
function Step($n, $t) { Write-Host ""; Write-Host "[$n/3] $t" -ForegroundColor Cyan }
function Ask($q, $def = "") { if ($Yes) { Write-Host "$q $(if ($def) { $def } else { "（Enter）" })"; return $def }; $a = Read-Host $q; if ([string]::IsNullOrWhiteSpace($a)) { $def } else { $a.Trim().Trim('"') } }
function Wait-Fix($t) { Say $t Yellow; if ($NoBurn) { Say "（-NoBurn なので先へ進みます）"; return $false }; if ($Yes) { exit 1 }; if ((Read-Host "直したら Enter（q で終わる）") -eq "q") { exit 1 }; $true }
function Quit($t) { Say $t Yellow; if (-not $Yes) { Read-Host "Enter で終わる" | Out-Null }; exit 1 }
# リポジトリの中の物（手元に無ければ GitHub から取る）
function Get-RepoFile($rel) {
  if ($Here) { $p = Join-Path $Here $rel; if (Test-Path $p) { return $p } }
  $p = Join-Path $Work ($rel -replace "/", "\"); if (Test-Path $p) { return $p }
  New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null
  Invoke-WebRequest "$Raw/$rel" -OutFile $p -UseBasicParsing; $p
}

Write-Host "disc-burner — DVD-R の記録面に絵を焼く" -ForegroundColor White
Say "Disc Image Studio（https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio）を使います。"

# ---------- 1. ハードウェア ----------
Step 1 "ドライブとディスクの確認"
$MediaName = @{ 0 = "不明"; 1 = "CD-ROM"; 2 = "CD-R"; 3 = "CD-RW"; 4 = "DVD-ROM"; 5 = "DVD-RAM"; 6 = "DVD+R"; 7 = "DVD+RW"; 8 = "DVD+R DL"; 9 = "DVD-R"; 10 = "DVD-RW"; 11 = "DVD-R DL" }
while ($true) {
  $m = New-Object -ComObject IMAPI2.MsftDiscMaster2
  if ($m.Count -eq 0) { if (Wait-Fix "DVD ドライブが見つかりません。") { continue } else { break } }
  $rec = New-Object -ComObject IMAPI2.MsftDiscRecorder2; $rec.InitializeDiscRecorder($m.Item(0))
  $fmt = New-Object -ComObject IMAPI2.MsftDiscFormat2Data
  Say ("ドライブ: " + $rec.VendorId.Trim() + " " + $rec.ProductId.Trim())
  if (-not $fmt.IsRecorderSupported($rec)) { Quit "このドライブは書き込みに使えません。" }
  $ok = $false; try { $ok = $fmt.IsCurrentMediaSupported($rec) } catch {}
  if (-not $ok) { if (Wait-Fix "書き込めるディスクが入っていません。空の DVD-R を入れてください。") { continue } else { break } }
  $fmt.Recorder = $rec
  $type = [int]$fmt.CurrentPhysicalMediaType
  Say ("ディスク: " + $MediaName[$type] + "（空: " + $(if ($fmt.MediaPhysicallyBlank) { "はい" } else { "いいえ" }) + "）")
  if (-not $fmt.MediaPhysicallyBlank) { if (-not $NoBurn) { try { $rec.EjectMedia() } catch {} }; if (Wait-Fix "使用済みのディスクです。空の DVD-R に替えてください。") { continue } else { break } }
  if ($type -ne 9) { if ((Ask "DVD-R ではありません。値が合わず絵がずれるかもしれません。続けますか？ [y/N]" "n") -notmatch "^y") { exit 1 } }
  break
}

# ---------- 2. ソフトウェア ----------
Step 2 "Disc Image Studio の確認"
$exe = @((Join-Path $Work $DisName), $(if ($Here) { Join-Path $Here $DisName })) | ? { $_ -and (Test-Path $_) } | Select -First 1
if ($exe) { Say "見つかりました: $exe" } else {
  if ((Ask "Disc Image Studio $DisVer（約82MB）を GitHub からダウンロードしますか？ [Y/n]" "y") -notmatch "^y") { Quit "Disc Image Studio が無いので終わります。" }
  $base = "https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/releases/download/$DisVer"
  $exe = Join-Path $Work $DisName
  Say "ダウンロード中…"
  $ProgressPreference = "SilentlyContinue"
  Invoke-WebRequest "$base/$DisName" -OutFile "$exe.part" -UseBasicParsing
  Invoke-WebRequest "$base/SHA256SUMS.txt" -OutFile "$Work\SHA256SUMS.txt" -UseBasicParsing; $sums = Get-Content "$Work\SHA256SUMS.txt" -Raw
  $want = (($sums -split "`n" | ? { $_ -match [regex]::Escape($DisName) } | Select -First 1) -split "\s+")[0].ToLower()
  $got = (Get-FileHash "$exe.part" -Algorithm SHA256).Hash.ToLower()
  if (-not $want -or $want -ne $got) { Remove-Item "$exe.part"; Quit "SHA256 が配布元の一覧と合いません。中止します。" }
  Move-Item "$exe.part" $exe -Force; Say "SHA256 を確かめました。" Green
}

# ---------- 3. 何を焼くか ----------
Step 3 "焼く絵"
if (-not $Image) {
  Say "Enter：既定のデザイン（文字・北天の星図・QR）"
  Say "画像のパス：自分の画像（PNG・JPG。正方形でなくてもよい）"
  $Image = Ask "&gt;" ""
}
$dither = 0
if (-not $Image) { $Image = Get-RepoFile "assets/default.png"; Say "既定のデザインを使います。" }
else {
  if (-not (Test-Path $Image)) { Quit "見つかりません: $Image" }
  # 自分の画像：4000x4000 のグレーに収め（黒で余白を埋める）、網点化は Disc Image Studio に任せる
  Add-Type -AssemblyName System.Drawing
  $src = [System.Drawing.Image]::FromFile((Resolve-Path $Image))
  $bmp = New-Object System.Drawing.Bitmap 4000, 4000; $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::Black); $g.InterpolationMode = "HighQualityBicubic"
  $k = 4000 / [math]::Max($src.Width, $src.Height); $w = [int]($src.Width * $k); $h = [int]($src.Height * $k)
  $cm = New-Object System.Drawing.Imaging.ColorMatrix(, [single[][]]@(@(.299, .299, .299, 0, 0), @(.587, .587, .587, 0, 0), @(.114, .114, .114, 0, 0), @(0, 0, 0, 1, 0), @(0, 0, 0, 0, 1)))
  $ia = New-Object System.Drawing.Imaging.ImageAttributes; $ia.SetColorMatrix($cm)
  $g.DrawImage($src, (New-Object System.Drawing.Rectangle ([int]((4000 - $w) / 2)), ([int]((4000 - $h) / 2)), $w, $h), 0, 0, $src.Width, $src.Height, "Pixel", $ia)
  $Image = Join-Path $Work "input.png"; $bmp.Save($Image, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $src.Dispose(); $dither = 1
  Say "4000x4000 のグレーにしました（白い所ほど焼けて光ります。絵が出るのは中心から半径 24〜58mm の輪だけ）。"
}
if (-not $Preset) { $Preset = Get-RepoFile "presets/default.json" }
$p = Get-Content $Preset -Raw -Encoding UTF8 | ConvertFrom-Json

# ---------- ISO と書き込み ----------
$iso = Join-Path $Work "disc.iso"
Say ""
Say "ISO を作ります（約15秒）…"
&amp; $exe solve --image $Image --iso-output $iso --total-sectors $p.totalSectors --fill-sectors $p.totalSectors `
  --inner-radius-mm $p.innerRadiusMm --outer-radius-mm $p.outerRadiusMm `
  --pitch-linear $p.pitchLinear --pitch-quadratic $p.pitchQuadratic --pitch-cubic $p.pitchCubic --tone-dither $dither | Out-Null
if (-not (Test-Path $iso)) { Quit "ISO を作れませんでした。" }
Say "ISO: $iso" Green
if ($NoBurn) { Say "（-NoBurn なので焼きません）"; exit 0 }

if ((Ask "${Speed}倍速で焼きます（約8分。終わるまで重い処理をしない）。Enter で開始、n でやめる" "y") -match "^n") { exit 0 }
Add-Type -TypeDefinition @"
using System; using System.Runtime.InteropServices;
public static class DiscBurnerShs { [DllImport("shlwapi.dll", CharSet=CharSet.Unicode, PreserveSig=false)]
  public static extern void SHCreateStreamOnFileEx(string f, uint mode, uint attr, bool create, IntPtr tmpl, [MarshalAs(UnmanagedType.Interface)] out object s); }
"@
$fmt.ClientName = "disc-burner"; $fmt.ForceMediaToBeClosed = $true
$want = 676 * $Speed; $sp = @($fmt.SupportedWriteSpeeds) | ? { $_ -le $want * 1.02 } | Sort-Object -Descending | Select -First 1
if (-not $sp) { $sp = $want }; $fmt.SetWriteSpeed($sp, $false)
$s = $null; [DiscBurnerShs]::SHCreateStreamOnFileEx($iso, 0x20, 0, $false, [IntPtr]::Zero, [ref]$s)
Say "書き込み中…（開始 $(Get-Date -f HH:mm)）"
try { $fmt.Write($s) } catch { Quit ("書き込みに失敗しました: " + $_.Exception.Message) }
Say "焼き上がりました（$(Get-Date -f HH:mm)）。光にかざして見てください。" Green
try { $rec.EjectMedia() } catch {}
if ((Ask "ISO（約4.7GB）を消しますか？ [Y/n]" "y") -match "^y") { Remove-Item $iso, "$iso.json" -ErrorAction SilentlyContinue }</pre></div>
  <p class="note">最新版は <a href="https://github.com/nemonowa/disc-burner/blob/main/burn-disc.ps1"><span class="mc-aqua mc-bold">GitHub</span> の burn-disc.ps1</a>。</p>
  </details>

毎回これを手でやるのは面倒なので、全部を<span class="mc-gold">1行</span>のコマンドにまとめました。空の <span class="mc-light_purple mc-bold">DVD-R</span> をドライブに入れて、<span class="mc-aqua mc-bold">PowerShell</span> にこれを貼るだけです。あとは Enter を押していけば<span class="mc-green">焼き上がります</span>。

`irm`（Invoke-RestMethod）で <span class="mc-aqua mc-bold">GitHub</span> から `burn-disc.ps1` の中身を文字列として取り、`[scriptblock]::Create` で実行できる形にして、`&` で動かしています。ファイルは保存しないので、後に何も残りません。

人のスクリプトを貼って動かすのは、中身を読んでからにしてください。中身は上の「全文を見る」で<span class="mc-green">読めます</span>（<span class="mc-gold">123行</span>）。

## 実際の見た目 {#look}

<figure class="shot"><img src="/source/asset/webp/disc-shot-wizard.webp" alt="disc-burner を実行した PowerShell の画面。1/3 から 3/3 まで進み ISO ができた" loading="lazy"><figcaption>実際の画面（焼かずに試した時。手順2はダウンロードから）</figcaption></figure>

### 1. ハードウェア準備 {#s1}

ドライブがあるか、空の <span class="mc-light_purple mc-bold">DVD-R</span> が入っているかを確かめます。

<div class="codebox"><button class="copy" type="button" data-for="k2">Copy</button>
<pre id="k2">$m   = New-Object -ComObject IMAPI2.MsftDiscMaster2
$rec = New-Object -ComObject IMAPI2.MsftDiscRecorder2
$rec.InitializeDiscRecorder($m.Item(0))
$fmt = New-Object -ComObject IMAPI2.MsftDiscFormat2Data
$fmt.IsRecorderSupported($rec)      # 書き込めるドライブか
$fmt.IsCurrentMediaSupported($rec)  # 書き込めるディスクが入っているか
$fmt.Recorder = $rec
$fmt.MediaPhysicallyBlank           # 空か
$fmt.CurrentPhysicalMediaType       # 9 = DVD-R</pre></div>

<span class="mc-aqua mc-bold">IMAPI2</span> は Windows に最初から入っている、ディスクに書き込むための機能で、エクスプローラーの「ディスクに書き込む」もこれを使っています。ソフトを足さずに <span class="mc-aqua mc-bold">PowerShell</span> から呼べます。

今回のハードは、ドライブが <span class="mc-light_purple mc-bold">ASUS DRW-24D5MT</span>（内蔵 DVD ドライブ）、ディスクが <span class="mc-light_purple mc-bold">DVD-R 4.7GB</span>（片面1層）、OS は <span class="mc-light_purple mc-bold">Windows 11</span> です。ドライブが無い（`$m.Count` が 0）、ディスクが無い、使用済み、の時は知らせて待ち、Enter で確かめ直します。種類が 9（<span class="mc-light_purple mc-bold">DVD-R</span>）以外だと、下の半径とピッチの値が合わず絵が<span class="mc-red">ずれる</span>かもしれないので、続けるか聞きます。

### 2. ソフトウェア準備 {#s2}

ISO を作るソフト、<span class="mc-aqua mc-bold">Disc Image Studio</span> を用意します。

<div class="codebox"><button class="copy" type="button" data-for="k3">Copy</button>
<pre id="k3">$base = "https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/releases/download/v1.8.0"
Invoke-WebRequest "$base/DiscImageStudio-v1.8.0-win-x64.exe" -OutFile $exe
Invoke-WebRequest "$base/SHA256SUMS.txt" -OutFile SHA256SUMS.txt
(Get-FileHash $exe -Algorithm SHA256).Hash   # 一覧の値と照らす</pre></div>

焼くための ISO を作るソフトが [<span class="mc-aqua mc-bold">Disc Image Studio</span>](https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio)（今回は v1.8.0、Windows x64 版、<span class="mc-gold">約82MB</span>）です。手元に無ければ、取ってよいか聞いてから <span class="mc-aqua mc-bold">GitHub</span> のリリースから取ります。配布元の `SHA256SUMS.txt` と値が合わなければ消して<span class="mc-red">止まり</span>ます。置き場は `%LOCALAPPDATA%\disc-burner` で、2回目からは取りません。

### 3. 素材作成 {#s3}

#### 焼く絵を選ぶ

既定のデザインか、自分の画像かを選びます。

<div class="codebox"><button class="copy" type="button" data-for="k4">Copy</button>
<pre id="k4" class="mc">Enter：既定のデザイン（文字・北天の星図・QR）
画像のパス：自分の画像（PNG・JPG。正方形でなくてもよい）
§f&gt;: §r</pre></div>

Enter だけなら、同梱の `assets/default.png`（[既定のデザイン](#layout)。網点にしてある白黒の画像）を使います。パスを入れた時は、.NET の `System.Drawing` で 4000×4000 の黒い画に収め、グレーにしてから渡します。白い所ほど焼けて光り、絵が出るのは中心から半径 <span class="mc-gold">24〜58mm</span> の輪だけです。

<details class="trap"><summary>⚠️ 線画にすると誰だか分からなくなる</summary>
    <p>くっきり見せたくて、3Dモデルの輪郭線だけを描いた線画を焼いた案は、細い線が網点の段階で<span class="mc-red">ちぎれて</span>、<span class="mc-red">ノイズの塊</span>になりました。</p>
    <p class="fix">カラーの絵をそのままグレーにして網点にする。肌や髪の面ごと出るので、<span class="mc-green">目元まで残る</span>。</p></details>

<details class="trap"><summary>⚠️ 外周まで使わないと足元が切れる</summary>
    <p>外側ほど面積が広くて目立ちます。最初の案は外側を余らせていて、足が<span class="mc-red">見切れて</span>いました。</p>
    <p class="fix">全身を高さ <span class="mc-gold">81mm</span> まで大きくし、外周いっぱいまで使う。</p></details>

<details class="qa"><summary>写真みたいな絵も出せる？</summary><p>出せます。白黒の網点で濃淡を出すので、新聞の写真のような見え方になります。<span class="mc-aqua mc-bold">disc-burner</span> に自分の写真のパスを渡せば、グレーにしてから <span class="mc-aqua mc-bold">Disc Image Studio</span> が網点にします。GUI ではディザリング・ガンマ・明るさ・階調数を調整できます（<a href="https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/blob/main/docs/README.ja.md">公式 README</a>の「トーン調整」）。細い線だけの絵は網点で<span class="mc-red">ちぎれる</span>ので、面のある絵のほうが向いています。</p></details>

<details class="qa"><summary>色は付けられる？</summary><p><span class="mc-aqua mc-bold">Disc Image Studio</span> の GUI には<b>カラー描画</b>があり、ディスクの溝の回折で色の付いた模様を作れます。色は見る角度で変わり、実物の色は画面のプレビューと違って見えると公式に書かれています（<a href="https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/blob/main/docs/README.ja.md">公式 README</a>の「カラー描画」「見え方」）。<span class="mc-aqua mc-bold">disc-burner</span> は白黒の描画だけで、カラーには対応していません。</p></details>

#### 絵を ISO にする {#s4}

選んだ絵を、そのまま焼ける ISO に変えます。

<div class="codebox"><button class="copy" type="button" data-for="k5">Copy</button>
<pre id="k5">DiscImageStudio-v1.8.0-win-x64.exe solve `
  --image disc.png --iso-output disc.iso `
  --total-sectors 2297888 --fill-sectors 2297888 `
  --inner-radius-mm 24.01512437415312 `
  --outer-radius-mm 58.11819396745862 `
  --pitch-linear 7.368417818399202E-06 `
  --pitch-quadratic -1.5060732232990538E-05 `
  --pitch-cubic 7.220534790534872E-06 `
  --tone-dither 0</pre></div>

<table class="stack">
    <thead><tr><th>引数</th><th>意味</th></tr></thead>
    <tbody>
      <tr><td class="n">solve</td><td>画面を開かずに、画像から焼ける ISO（<span class="mc-gold">約4.7GB</span>）を作る。<span class="mc-gold">約15秒</span></td></tr>
      <tr><td class="n">--total-sectors</td><td>ディスク全体のセクタ数。<span class="mc-light_purple mc-bold">DVD-R 4.7GB</span> は 2297888</td></tr>
      <tr><td class="n">--fill-sectors</td><td>絵のために埋める範囲。全面使うので同じ値</td></tr>
      <tr><td class="n">--inner/outer-radius-mm</td><td>データ領域の内側と外側の半径</td></tr>
      <tr><td class="n">--pitch-*</td><td>溝の間隔の補正（1〜3次）。<span class="mc-red">ずれる</span>と絵が渦状に歪む</td></tr>
      <tr><td class="n">--tone-dither</td><td>0：網点にしてある画像をそのまま使う（既定のデザイン）。1：グレーの画像をソフトが網点にする（自分の画像）</td></tr>
    </tbody>
  </table>

半径とピッチは、上のドライブとディスクの組み合わせでキャリブレーションした値で、`presets/default.json` に入れてあります。ほかの組み合わせでは変わるので、まず<span class="mc-gold">1枚</span>試すか、[L3Project の記事](https://l3project.com/doujin/disc-image-studio/)の手順で自分の値を出して `-Preset` で渡します。

<details class="qa"><summary>違うディスクやドライブでも、この数値で焼ける？</summary><p>この記事の値は <span class="mc-light_purple mc-bold">ASUS DRW-24D5MT</span> と <span class="mc-light_purple mc-bold">DVD-R 4.7GB</span> の組み合わせで求めた物です。ほかの組み合わせでは、GUI の内蔵プリセットからディスクに合う物を選ぶか、ディスクの写真から半径とトラックピッチを求めます。手順は<a href="https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/blob/main/docs/CALIBRATION_TUTORIAL.md">公式のキャリブレーション手順</a>（英語版・中国語版）と、写真つきの<a href="https://l3project.com/doujin/disc-image-studio/">L3Project の記事</a>にあります。対応しているのは <span class="mc-light_purple mc-bold">CD-R</span>/RW、片面一層 DVD±R/RW、片面一層 BD-R/BD-RE です。求めた値は <code>presets/default.json</code> と同じ形にして <code>-Preset</code> で渡せます。</p></details>

<details class="qa"><summary>焼いたディスクにデータも入れられる？</summary><p>入れられます。GUI の「ディスクに収録するファイル」でフォルダーを選ぶと、データを内周か外周に置き、残りに絵を描きます（<a href="https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio/blob/main/docs/README.ja.md">公式 README</a>の「ディスク同梱ファイル」）。そのぶん絵の面積は減ります。<span class="mc-aqua mc-bold">disc-burner</span> は全面を絵に使うので、データは入りません。</p></details>

<figure class="shot"><img src="/source/asset/webp/disc-shot-preview.webp" alt="Disc Image Studio のプレビュー画面。既定のデザインがディスクの形で表示されている" loading="lazy"><figcaption>既定のデザインを <span class="mc-aqua mc-bold">Disc Image Studio</span> の画面で開いた所（プレビュー）。焼く前に見え方を確かめられる</figcaption></figure>

<figure class="shot"><img src="/source/asset/webp/disc-shot-calib.webp" alt="Disc Image Studio のキャリブレーション画面" loading="lazy"><figcaption>半径とピッチは、この画面のキャリブレーションで求める</figcaption></figure>

### 4. 書き込み開始！ {#s5}

ISO を<span class="mc-gold">8倍速</span>で <span class="mc-light_purple mc-bold">DVD-R</span> に書き込みます。

<div class="codebox"><button class="copy" type="button" data-for="k6">Copy</button>
<pre id="k6">$fmt.SetWriteSpeed(676 * 8, $false)   # 1倍速 = 676 セクタ/秒
[DiscBurnerShs]::SHCreateStreamOnFileEx($iso, 0x20, 0, $false, [IntPtr]::Zero, [ref]$s)
$fmt.Write($s)
$rec.EjectMedia()</pre></div>

1 の <span class="mc-aqua mc-bold">IMAPI2</span> で書き込みます。ISO をそのまま渡すため、Windows の `SHCreateStreamOnFileEx` で、ISO ファイルを <span class="mc-aqua mc-bold">IMAPI2</span> が読める形（ストリーム）にして渡しています。速度は**<span class="mc-gold">8倍速</span>に固定**です（下の注意）。<span class="mc-gold">1枚</span><span class="mc-gold">約8分</span>。

<details class="trap"><summary>⚠️ 16倍速で焼くと途中で止まる</summary>
    <p>「速く焼けば反射の差がはっきりするかも」と<span class="mc-red mc-bold">16倍速</span>を<span class="mc-gold">3回</span>。<span class="mc-gold">3回</span>とも途中で「<span class="mc-red">回復できないエラー</span>」で<span class="mc-red">止まり</span>、外周が書かれませんでした。書けた所も、外側ほど絵が<span class="mc-red">ずれました</span>。ドライブは外側に行くほど回転や書き方を切り替えるので、溝の位置の前提が崩れるのだと思います。</p>
    <p class="fix"><span class="mc-gold">8倍速</span>に固定する。<span class="mc-gold">8倍速</span>では毎回、<span class="mc-green">最後まで焼けた</span>（<span class="mc-gold">1枚</span><span class="mc-gold">約8分</span>）。</p></details>

<details class="trap tip"><summary>💡 焼いている間にほかの重い処理を走らせない</summary>
    <p>書き込み中に3Dの書き出しなどを同時に動かすと、書き込みが<span class="mc-red">失敗する</span>おそれがあります。焼くのは<span class="mc-gold">1枚</span><span class="mc-gold">約8分</span>なので、その間は待つ。</p>
    <p class="fix">絵の準備は焼く前に全部済ませる。</p></details>

<figure class="shot"><img src="/source/asset/webp/disc-shot-burn.webp" alt="Disc Image Studio の書き込み画面。ドライブと書き込み速度を選ぶ" loading="lazy"><figcaption>GUI で焼く時の書き込み画面。速度の既定は「自動（最低速度）」</figcaption></figure>

### 5. 完成！！！ {#s6}

焼き終わるとディスクが出てきて、ISO（<span class="mc-gold">約4.7GB</span>）を消すか聞かれます。Enter で消えます。

記録面を光にかざして、角度を変えながら見てください。焼いた所と焼いていない所で反射が変わり、絵が浮きます。色は光の当たり方で緑・金・赤と変わります。

<figure class="shot sq"><img src="/source/asset/jpg/disc-disc3.jpg" alt="焼き上がったDVD-R。緑に光る全身と星図" loading="lazy"><figcaption>焼き上がった<span class="mc-gold">1枚</span>。角度で色が変わる</figcaption></figure>

<table class="stack">
    <thead><tr><th>オプション</th><th>意味</th></tr></thead>
    <tbody>
      <tr><td class="n">-Image</td><td>焼く画像を最初から指定する</td></tr>
      <tr><td class="n">-NoBurn</td><td>ISO まで作って焼かない</td></tr>
      <tr><td class="n">-Preset</td><td>半径・ピッチの JSON を替える</td></tr>
      <tr><td class="n">-Speed</td><td>書き込みの倍速。既定は 8</td></tr>
    </tbody>
  </table>

</section>

<section id="layout" markdown="1">

## 既定のデザインと、星図の作り方

<div class="fig" aria-label="ディスク上の配置図">
    <svg viewBox="0 0 400 400" role="img">
      <circle cx="200" cy="200" r="194" fill="#001d2e" stroke="#8fd3ff" stroke-opacity=".6"/>
      <g fill="#8fd3ff" opacity=".5"><circle cx="90" cy="150" r="2"/><circle cx="120" cy="300" r="2.5"/><circle cx="300" cy="80" r="2"/><circle cx="330" cy="260" r="1.8"/><circle cx="70" cy="250" r="1.6"/><path d="M90 150 L120 175 L105 205 M300 80 L330 110 L318 140 M120 300 L150 320 L170 350" stroke="#8fd3ff" stroke-width=".8" fill="none"/></g>
      <circle cx="200" cy="200" r="80" fill="#000" stroke="#8fd3ff" stroke-opacity=".35"/>
      <circle cx="190" cy="85" r="58" fill="#ff7f50" fill-opacity=".28" stroke="#ff7f50"/>
      <rect x="268" y="100" width="70" height="230" rx="30" fill="#4fb3e8" fill-opacity=".3" stroke="#4fb3e8"/>
      <rect x="22" y="180" width="100" height="44" rx="4" fill="none" stroke="#f0f8ff" stroke-width="2"/>
      <rect x="172" y="300" width="56" height="56" fill="#f0f8ff" fill-opacity=".85"/>
      <g font-family="DM Mono, monospace" font-size="13" fill="#f0f8ff" text-anchor="middle"><text x="190" y="90">顔の寄り</text><text x="303" y="220">全身</text><text x="72" y="207">DISC</text><text x="200" y="205" fill="#a9c6d8">穴</text><text x="200" y="380">QR</text></g>
    </svg>
  </div>

<table class="stack">
    <thead><tr><th>要素</th><th>位置と大きさ</th></tr></thead>
    <tbody>
      <tr><td>文字</td><td>左に中抜きの「DISC」、外周に沿って弧の文字4本</td></tr>
      <tr><td>全身</td><td>高さ <span class="mc-gold">81mm</span>、中心から右へ <span class="mc-gold">37mm</span></td></tr>
      <tr><td>顔の寄り</td><td>直径 <span class="mc-gold">58mm</span>、中心から <span class="mc-gold">36mm</span>・114° の所。縁取らず周りをぼかし、文字の下に敷く</td></tr>
      <tr><td>QR</td><td>中心から <span class="mc-gold">40.5mm</span>・真下（270°）</td></tr>
      <tr><td>星図</td><td>一番奥。絵・文字・QRの周りは空けて、すき間だけを星で埋める</td></tr>
    </tbody>
  </table>

星図は、本物の星の位置（Hipparcos 星表、5等星まで）と、Stellarium の星座線から自分で描きました。内周を天の北極、外周を赤緯 −30° にした「北天の輪」です。全体がばらばらに見えていたのが、これを敷いた途端に<span class="mc-gold">1枚</span>の夜空になりました。今回やった中で、見た目がいちばん変わりました。

</section>

応用編
{:.part #adv}

<section id="advanced" markdown="1">

## 自分の絵やキャラを焼く

ここからは、<span class="mc-gold">1行</span>のコマンドの中身を自分でいじりたい人向けです。

</section>

<section id="image" markdown="1">

## 応用① 配置を自分で組む {#adv1}

最終的に渡すのは**<span class="mc-gold">4000×4000px</span> の白黒2値の PNG**です。<span class="mc-gold">120mm</span>＝<span class="mc-gold">4000px</span>（<span class="mc-gold">1mm</span>＝<span class="mc-gold">約33.3px</span>）として、ディスクの中心＝画像の中心。

- **絵が出るのは半径 <span class="mc-gold">24〜58mm</span> の輪**だけ。中心の穴の周りと外周の縁には何も出ません。
- 白＝焼く（光り方が変わる所）。黒い地に白で描くと、冒頭の写真のように絵が浮きます。
- 濃淡は網点で表す。グレーの画像を Pillow の `convert("1")`（誤差拡散）で2値にするだけ。
- 文字は太めのゴシック。中抜き（縁だけ）の大きな文字も、縁の太さ <span class="mc-gold">0.4mm</span> で読めました。

文字・弧の文字・QR・星図・透過 PNG の配置は、<span class="mc-aqua mc-bold">disc-burner</span> に同梱の `make_disc.py`（Python＋Pillow、QR は segno）で JSON から組めます。できた画像を `-Image` で渡せば焼けます。

QR コードを入れる時は、次の2つに気をつけてください。既定のデザインの QR は、この設定で作っています。

<details class="trap"><summary>⚠️ 細かいQRは光って読めない</summary>
    <p>点が細かいQRは、記録面の反射で光って、スマホで読み取れません。</p>
    <p class="fix">点の数が少ないバージョン2（25×25）を幅<span class="mc-gold">16mm</span>で。詳しくは次の枠。</p></details>

<details class="trap tip"><summary>💡 QR の作り方（スマホで読めた設定）</summary>
  <table class="stack">
    <thead><tr><th>設定</th><th>値</th><th>理由</th></tr></thead>
    <tbody>
      <tr><td>バージョン</td><td class="n">2（25×25）</td><td>点を大きくできる。短いURLならこれで足りる</td></tr>
      <tr><td>誤り訂正</td><td class="n">L</td><td>点の数を増やさないため</td></tr>
      <tr><td>幅</td><td class="n">16mm</td><td>1点が<span class="mc-gold">約0.6mm</span>。反射で光っても読める大きさ</td></tr>
      <tr><td>色</td><td>白黒反転</td><td>暗い地に明るい点。白い余白は付けず、周りを暗くしておく</td></tr>
    </tbody>
  </table>
  <p>白い四角を敷かないので、星図とつながって見えます。スマホのカメラは、白黒反転のQRもそのまま読めました。</p></details>

<figure class="shot sq"><img src="/source/asset/webp/disc-prev-teto.webp" alt="重音テトの全身と顔の寄り、文字、星図、QR を配置したディスクの画像" loading="lazy"><figcaption>同じ作り方でキャラを入れて組んだ例（焼く前の画像）。実際に焼いた物は冒頭の写真</figcaption></figure>

</section>

<section id="chara" markdown="1">

## 応用② MMD のキャラを毎回同じポーズで書き出す

丸いディスクの右側に、中心の穴をよけて収まる形を探して、前かがみで敬礼し、片手を腰に当てる姿勢に落ち着きました。体を中心側へ傾けると、頭が上の空きへ、足が外周へ伸びて、輪の形にぴったり沿います。

このポーズを <span class="mc-aqua mc-bold">MMD</span> のポーズファイル（.vpd）<span class="mc-gold">1枚</span>にしておけば、モデルを替えても同じ構図で書き出せます。最初は <span class="mc-aqua mc-bold">MMD</span> を外から操作して書き出していましたが、1体<span class="mc-gold">1分</span>半かかり、<span class="mc-aqua mc-bold">MMD</span> は1つずつしか動かせません。<span class="mc-aqua mc-bold">Blender</span>＋mmd\_tools に乗り換えて、画面なしで全身と上半身の<span class="mc-gold">2枚</span>が<span class="mc-gold">約5秒</span>になりました。材質をテクスチャの色のまま光らせ、陰影を少しだけ付けると、<span class="mc-aqua mc-bold">MMD</span> の見た目に近くなりました。

<details class="trap"><summary>⚠️ MMD のポーズ保存は選んだ骨だけ</summary>
    <p><span class="mc-aqua mc-bold">MMD</span> で直したポーズを「ポーズデータ保存」したら、左手首1本しか入っていませんでした。</p>
    <p class="fix">保存の前に、画面でモデル全体をドラッグして全部の骨を選ぶ。</p></details>

<details class="trap"><summary>⚠️ Blender（画面なし）で .vpd を読んでもポーズが付かない</summary>
    <p><span class="mc-aqua mc-bold">mmd_tools</span> の <code>import_vpd</code> は、画面なし（<code>blender -b</code>）だと何もしませんでした。さらに <span class="mc-aqua mc-bold">Blender</span> の骨は「腕.R」のような名前なので、日本語の骨名と合わず腕が動きません。</p>
    <p class="fix"><span class="mc-aqua mc-bold">mmd_tools</span> の中の <code>VPDImporter</code> を直接呼び、骨は <code>mmd_bone.name_j</code>（日本語名）で引く。</p></details>

</section>

<section id="ref" markdown="1">

## 参考・クレジット

<ul class="credits">
    <li><a href="https://github.com/JiaFeiMiao-K-Cat/DiscImageStudio"><span class="mc-aqua mc-bold">Disc Image Studio</span></a>（<span class="mc-aqua mc-bold">GitHub</span>）</li>
    <li><a href="https://www.blender.org/"><span class="mc-aqua mc-bold">Blender</span></a>（GPL）／<a href="https://github.com/MMD-Blender/blender_mmd_tools"><span class="mc-aqua mc-bold">mmd_tools</span></a>（GPL）／<a href="https://sites.google.com/view/vpvp/"><span class="mc-aqua mc-bold">MikuMikuDance</span></a>（樋口優 氏）</li>
    <li><a href="https://python-pillow.org/">Pillow</a>／<a href="https://github.com/heuer/segno">segno</a>（QRコード）</li>
    <li>星座線：<a href="https://github.com/Stellarium/stellarium/tree/master/skycultures/modern">Stellarium「modern」スカイカルチャー</a>、<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ja">CC BY-SA 4.0</a>。これをもとにした星図の絵も CC BY-SA 4.0 で扱います</li>
    <li>星の位置：The Hipparcos Catalogue（ESA 1997、<a href="https://cdsarc.cds.unistra.fr/ftp/I/239/">CDS I/239</a>）</li>
    <li><span class="mc-aqua mc-bold">MMD</span>モデル：arue式重音テト ver2.01（arue 氏）、nowa（nemo）。各モデルの利用規約の範囲で使用</li>
    <li>重音テト © TWINDRILL</li>
    <li>れれれp さん「<span class="mc-aqua mc-bold">Disc Image Studio</span> の使い方」（<a href="https://l3project.com/doujin/disc-image-studio/">L3Project</a>）</li>
  </ul>

</section>
{% endraw %}
