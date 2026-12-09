
const photos = [
  ['Tokyo Big Sight exterior 2024-02-12.jpg', 'Masahiko OHKUBO', 'CC BY 2.0', 'by/2.0'],
  ['Tokyo Big Sight (Unsplash).jpg', 'takaharu SAWA', 'CC0 1.0', 'publicdomain/zero/1.0'],
  ['MakuhariMesse9-11.jpg', 'のどごし隊長', 'CC BY-SA 3.0', 'by-sa/3.0'],
  ['Makuhari Messe Avenue.jpg', 'CLP', 'Public domain', ''],
  ['Exhibition Hall Pacifico Yokohama JPN 001.jpg', 'ignis', 'CC BY-SA 3.0', 'by-sa/3.0'],
  ['PacificoYokohamaExhibitionHall.JPG', 'Rsa', 'CC BY-SA 3.0', 'by-sa/3.0'],
];

export default function Credits() {
  return <main className="wrap inner-page credits-page"><a href="/" className="back">← 会場一覧に戻る</a><h1>写真クレジット</h1><p className="muted">会場外観・周辺の参考写真。掲載にあたり縮小し、表示枠に合わせてトリミングしています。</p>
    <ul>{photos.map(([file, author, label, license]) => <li key={file}><a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file)}>{file}</a> — {author} ／ {license ? <a href={'https://creativecommons.org/' + (license.startsWith('publicdomain') ? '' : 'licenses/') + license + '/'}>{label}</a> : label}</li>)}</ul>
  </main>;
}