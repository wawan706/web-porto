/* ===== Ikon & helper ===== */
const I=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON={
 cv:I('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="2.5"/><path d="M8 17c1-3 7-3 8 0"/>'),
 project:I('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'),
 materi:I('<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z"/>'),
 it:I('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M8 9l-2 2 2 2M16 9l2 2-2 2"/>'),
 el:I('<path d="M3 12h4l2-5 4 10 2-5h6"/>'),
 aero:I('<path d="M12 3c3 3 4 7 3 12h-6c-1-5 0-9 3-12zM9 15l-3 4M15 15l3 4M12 15v5"/><circle cx="12" cy="9" r="1.2"/>')};
const card=(h,ic,t,d)=>`<a class="card" href="#${h}">${ICON[ic]||''}<h3>${t}</h3><p>${d}</p></a>`;
const cards=(a)=>`<div class="grid">${a.map(x=>card(...x)).join('')}</div>`;
const fig=(svg,cap)=>`<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
const heroSVG=`<svg viewBox="0 0 320 220" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="20" y="20" width="70" height="40" rx="4"/><rect x="125" y="90" width="70" height="40" rx="4"/><rect x="230" y="20" width="70" height="40" rx="4"/><rect x="125" y="160" width="70" height="40" rx="4"/><path d="M90 40h20v70h15M230 40h-20v70h-15M160 130v30" stroke-dasharray="4 3"/><circle cx="55" cy="40" r="8"/><path d="M255 40h20M255 30h20M255 50h20M160 105v10M150 180h20"/></svg>`;

/* ===== KONTEN: tambah halaman baru dengan menambah entri di R =====
   kunci = path hash; t = judul (dipakai breadcrumb); h = fungsi HTML */
const R={
'':{t:'Beranda',h:()=>`
<section class="hero"><div>
<h1>Halo, saya Wawan</h1>
<p>Mahasiswa/engineer yang tertarik pada sistem dan komputasi: dari transistor sampai penggunaan gadget sehari-hari. Situs ini berisi CV, proyek, dan catatan belajar yang saya rapikan sebagai basis pengetahuan pribadi.</p>
<p><b>Fokus belajar:</b> Matematika, Fisika, IT, Elektronika, dan Aerospace.</p>
</div>${heroSVG}</section>
<div class="cta">${card('/cv','cv','CV','Pendidikan, skill, pengalaman')}${card('/project','project','Project','Karya dan eksperimen')}${card('/materi','materi','Materi','Catatan belajar terstruktur')}</div>`},

'/cv':{t:'CV',h:()=>`
<h1>Curriculum Vitae</h1><button class="filters noprint" onclick="print()" style="font:inherit;font-family:var(--mono);padding:.4rem 1rem;border:1px solid var(--a);background:none;color:var(--a);border-radius:4px;cursor:pointer">Cetak / simpan PDF</button>
<h2>Pendidikan</h2><div class="tl"><div><small>2022 - sekarang</small><br><b>S1 [Program Studi]</b>, [Universitas]<br>IPK [x.xx]</div><div><small>2019 - 2022</small><br><b>SMA/SMK [Nama Sekolah]</b></div></div>
<h2>Keahlian teknis</h2><p>${['HTML/CSS','JavaScript','Python','C/C++','Git','Rangkaian digital'].map(s=>`<span class="badge">${s}</span>`).join('')}</p>
<h2>Pengalaman & organisasi</h2><div class="tl"><div><small>2023 - 2024</small><br><b>[Jabatan]</b>, [Organisasi]<br>Deskripsi singkat peran dan hasil.</div></div>
<h2>Pencapaian</h2><ul><li>[Juara/penghargaan/sertifikasi], [tahun]</li><li>[Pencapaian lain]</li></ul>`},

'/project':{t:'Project',h:()=>{
 const P=[['Website portofolio','web','Situs statis tanpa framework.',['HTML','CSS','JS']],['Simulator DFA','web','Visualisasi automata di browser.',['JS','SVG']],['Lampu lalu lintas','elektronika','Rangkaian dengan gerbang logika.',['Arduino','C++']],['Pelacak roket mini','aerospace','Telemetri sederhana dari sensor.',['Python','IMU']]];
 return `<h1>Project</h1><div class="filters" role="group" aria-label="Filter kategori">${['semua','web','elektronika','aerospace'].map((c,i)=>`<button data-f="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div>
 <div class="grid" id="pg">${P.map(p=>`<article class="card" data-c="${p[1]}"><h3>${p[0]}</h3><p>${p[2]}</p><p>${p[3].map(b=>`<span class="badge">${b}</span>`).join('')}</p><p style="margin-top:.6rem"><a href="#/project">GitHub</a> | <a href="#/project">Demo</a></p></article>`).join('')}</div>`},
 init(){const b=[...document.querySelectorAll('[data-f]')];b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));document.querySelectorAll('#pg>[data-c]').forEach(c=>c.hidden=x.dataset.f!='semua'&&c.dataset.c!=x.dataset.f)})}},

'/materi':{t:'Materi',h:()=>`<h1>Perpustakaan Materi</h1><p>Pilih bidang. Setiap bidang punya warna aksen sendiri.</p>
<div class="grid">${card('/materi/it','it','IT','Ilmu komputer dan rekayasa perangkat lunak')}${card('/materi/elektronika','el','Elektronika','Rangkaian, komponen, sistem digital')}${card('/materi/aerospace','aero','Aerospace','Aerodinamika, orbit, telemetri')}</div>`},

'/materi/it':{t:'IT',h:()=>`<h1>IT</h1><p>Sub-bidang yang sedang saya catat.</p>${cards([['/materi/it/algoritma','it','Algoritma & Struktur Data','Segera hadir'],['/materi/it/arsitektur','it','Arsitektur Komputer','Segera hadir'],['/materi/it/teori-komputasi','it','Teori Komputasi','Automata, bahasa formal, kemampuan komputasi'],['/materi/it/os','it','Sistem Operasi','Segera hadir']])}`},
'/materi/it/algoritma':{t:'Algoritma & Struktur Data',h:()=>stub('Algoritma & Struktur Data')},
'/materi/it/arsitektur':{t:'Arsitektur Komputer',h:()=>stub('Arsitektur Komputer')},
'/materi/it/os':{t:'Sistem Operasi',h:()=>stub('Sistem Operasi')},
'/materi/elektronika':{t:'Elektronika',h:()=>stub('Elektronika',`<svg viewBox="0 0 400 80" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--a);width:100%"><path d="M0 40h80l10-20 20 40 20-40 20 40 10-20h240"/><circle cx="80" cy="40" r="4"/><circle cx="320" cy="40" r="4"/></svg>`)},
'/materi/aerospace':{t:'Aerospace',h:()=>stub('Aerospace',`<svg viewBox="0 0 400 120" fill="none" stroke="currentColor" stroke-width="1.5" style="color:var(--a);width:100%"><ellipse cx="200" cy="60" rx="170" ry="45" stroke-dasharray="5 4"/><circle cx="200" cy="60" r="14"/><circle cx="360" cy="48" r="5" fill="currentColor"/><path d="M30 110h340"/></svg>`)},

'/materi/it/teori-komputasi':{t:'Teori Komputasi',h:()=>`<h1>Teori Komputasi</h1><p>Cabang ilmu yang bertanya: masalah apa yang bisa diselesaikan komputer, dan seberapa efisien? Ia memakai model matematis sebagai pengganti mesin nyata.</p>
<h2>Sub-topik</h2>${cards([['/materi/it/teori-komputasi/automata','it','Teori Bahasa & Automata','Hierarki Chomsky, DFA/NFA, regex'],['/materi/it/teori-komputasi/kompleksitas','it','Kompleksitas','Segera hadir'],['/materi/it/teori-komputasi/decidability','it','Decidability','Segera hadir']])}`},
'/materi/it/teori-komputasi/kompleksitas':{t:'Kompleksitas',h:()=>stub('Kompleksitas')},
'/materi/it/teori-komputasi/decidability':{t:'Decidability',h:()=>stub('Decidability')},

'/materi/it/teori-komputasi/automata':{t:'Teori Bahasa & Automata',h:()=>ARTIKEL}};

function stub(n,svg=''){return `<h1>${n}</h1>${svg}<div class="note">Halaman template. Salin entri ini di <code>script.js</code> untuk menambah materi baru.</div><h2>Ringkasan</h2><p>Tulis ringkasan di sini.</p><h2>Konsep utama</h2><ul><li>Konsep 1</li><li>Konsep 2</li></ul><h2>Referensi</h2><ul><li>[Buku/artikel]</li></ul>`}

/* ===== Artikel Hierarki Chomsky ===== */
const layersSVG=`<svg viewBox="0 0 560 250" fill="none" stroke="currentColor" stroke-width="1.4" role="img" aria-label="Lapisan komputer dari fisik ke matematika">
${['Model matematis: automata, bahasa formal','Perangkat lunak: program, compiler, OS','Arsitektur instruksi (ISA)','Gerbang logika dan rangkaian digital','Fisik: listrik dan transistor'].map((t,i)=>`<rect x="${40+i*14}" y="${10+i*46}" width="${480-i*28}" height="38" rx="4" ${i==0?'stroke-width="2.4"':''}/><text x="280" y="${34+i*46}" text-anchor="middle">${t}</text>`).join('')}
<path d="M18 230V20M18 20l-5 8M18 20l5 8"/></svg>`;
const chomskySVG=`<svg viewBox="0 0 560 300" fill="none" stroke="currentColor" stroke-width="1.5" role="img" aria-label="Hierarki Chomsky konsentris"><g transform="translate(150 150)">
<circle r="140"/><circle r="105"/><circle r="70"/><circle r="35" stroke-width="3"/>
<text y="-122" text-anchor="middle">Tipe 0</text><text y="-87" text-anchor="middle">Tipe 1</text><text y="-52" text-anchor="middle">Tipe 2</text><text y="4" text-anchor="middle">Tipe 3</text></g>
<text x="330" y="60">Tipe 0: Unrestricted, Mesin Turing</text><text x="330" y="110">Tipe 1: Context-sensitive, LBA</text><text x="330" y="160">Tipe 2: Context-free, Pushdown</text><text x="330" y="210">Tipe 3: Regular, Finite Automata</text></svg>`;
const dfaSVG=`<svg viewBox="0 0 440 190" fill="none" stroke="currentColor" stroke-width="1.6" role="img" aria-label="DFA untuk string biner berakhiran 01">
<defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor" stroke="none"/></marker></defs>
<path d="M10 80h40" marker-end="url(#ar)"/>
<circle cx="80" cy="80" r="30"/><circle cx="220" cy="80" r="30"/><circle cx="360" cy="80" r="30"/><circle cx="360" cy="80" r="24"/>
<text x="73" y="84">q0</text><text x="213" y="84">q1</text><text x="353" y="84">q2</text>
<path d="M110 80h80" marker-end="url(#ar)"/><text x="145" y="72">0</text>
<path d="M250 80h80" marker-end="url(#ar)"/><text x="285" y="72">1</text>
<path d="M65 52C55 10 105 10 95 52" marker-end="url(#ar)"/><text x="77" y="16">1</text>
<path d="M205 52C195 10 245 10 235 52" marker-end="url(#ar)"/><text x="217" y="16">0</text>
<path d="M345 108C300 170 250 160 228 110" marker-end="url(#ar)"/><text x="288" y="168">0</text>
<path d="M365 110C340 185 120 190 85 110" marker-end="url(#ar)"/><text x="225" y="187">1</text></svg>`;
const ARTIKEL=`<h1>Teori Bahasa dan Automata & Hierarki Chomsky</h1>
<p class="note">Alur: komputer nyata → model abstrak → pengelompokan bahasa → fokus pada Tipe 3.</p>
<h2>Tahap 1: Gambaran besar komputer</h2>
<p>Komputer bekerja berlapis. Di dasar ada listrik yang mengalir lewat transistor, yang bertindak sebagai saklar. Saklar disusun menjadi gerbang logika (AND, OR, NOT), lalu menjadi rangkaian yang bisa menghitung dan menyimpan bit. Di atasnya ada arsitektur instruksi (ISA) yang mendefinisikan operasi yang dipahami prosesor. Software, dari OS sampai aplikasi, dibangun di atas ISA. Lapisan teratas adalah model matematis yang membuang semua detail fisik.</p>
${fig(layersSVG,'Gambar 1. Lapisan komputer, dari fisik (bawah) ke abstraksi matematis (atas).')}
<h2>Tahap 2: Menuju abstraksi teori komputasi & automata</h2>
<p>Mesin fisik terlalu rumit untuk dibuktikan secara matematis. Maka kita memodelkannya sebagai <b>mesin abstrak (automata)</b>: sejumlah keadaan (state), alfabet masukan, dan aturan perpindahan. Mesin membaca string simbol dan menjawab "diterima" atau "ditolak". Himpunan semua string yang diterima disebut <b>bahasa formal</b>. Jadi mengenali pola sama dengan memutuskan apakah suatu string anggota bahasa.</p>
<h2>Tahap 3: Pengantar Hierarki Chomsky</h2>
<p>Noam Chomsky membagi tata bahasa formal menjadi empat tingkat, dari paling umum ke paling terbatas. Setiap tingkat adalah himpunan bagian dari tingkat di atasnya.</p>
${fig(chomskySVG,'Gambar 2. Hierarki Chomsky: Tipe 3 berada paling dalam.')}
<table><tr><th>Tipe</th><th>Tata bahasa</th><th>Mesin</th><th>Bentuk aturan</th></tr>
<tr><td>0</td><td>Unrestricted</td><td>Mesin Turing</td><td>α → β</td></tr>
<tr><td>1</td><td>Context-sensitive</td><td>Linear-bounded</td><td>αAβ → αγβ</td></tr>
<tr><td>2</td><td>Context-free</td><td>Pushdown automaton</td><td>A → γ</td></tr>
<tr><td>3</td><td>Regular</td><td>Finite automaton</td><td>A → aB atau A → a</td></tr></table>
<h2>Tahap 4: Layer 3, Regular Grammar & Finite Automata</h2>
<h3>4.1 Definisi formal</h3>
<p>Regular grammar adalah G = (V, Σ, R, S) dengan: V himpunan variabel (non-terminal), Σ alfabet terminal, R himpunan aturan produksi, S ∈ V simbol awal.</p>
<ul><li><b>Right-linear:</b> aturan berbentuk <code>A → wB</code> atau <code>A → w</code> (w adalah string terminal; non-terminal hanya di ujung kanan).</li><li><b>Left-linear:</b> aturan berbentuk <code>A → Bw</code> atau <code>A → w</code> (non-terminal di ujung kiri).</li></ul>
<p>Keduanya menghasilkan kelas bahasa yang sama (bahasa regular), tetapi tidak boleh dicampur dalam satu tata bahasa.</p>
<p>Contoh (right-linear) untuk string biner berakhiran 01:</p>
<pre>S → 0S | 1S | 0A
A → 1</pre>
<h3>4.2 Hubungan dengan DFA, NFA, dan Regex</h3>
<ul><li><b>DFA:</b> 5-tuple (Q, Σ, δ, q0, F). Untuk tiap state dan simbol ada tepat satu transisi.</li><li><b>NFA:</b> boleh punya beberapa transisi (atau ε-transisi) dari satu state. Setiap NFA dapat diubah ke DFA lewat <i>subset construction</i>, jadi daya ungkapnya sama.</li><li><b>Regex:</b> notasi ringkas bahasa regular. Contoh di atas: <code>(0|1)*01</code>.</li></ul>
<p>Teorema Kleene: regular grammar, DFA, NFA, dan regex mendeskripsikan kelas bahasa yang persis sama.</p>
<h3>4.3 Contoh langkah demi langkah</h3>
<p>Bahasa L = string biner yang berakhiran <code>01</code>. Q = {q0, q1, q2}, Σ = {0,1}, awal q0, final F = {q2}.</p>
${fig(dfaSVG,'Gambar 3. DFA untuk L. Lingkaran ganda (q2) adalah state penerima.')}
<table><tr><th>δ</th><th>0</th><th>1</th></tr><tr><td>→ q0</td><td>q1</td><td>q0</td></tr><tr><td>q1</td><td>q1</td><td>q2</td></tr><tr><td>*q2</td><td>q1</td><td>q0</td></tr></table>
<p><b>Validasi string "1101":</b></p>
<pre>q0 --1--> q0 --1--> q0 --0--> q1 --1--> q2   (final) → DITERIMA</pre>
<p><b>Validasi string "0110":</b></p>
<pre>q0 --0--> q1 --1--> q2 --1--> q0 --0--> q1   (bukan final) → DITOLAK</pre>
<h3>4.4 Penerapan di dunia IT</h3>
<ul><li><b>Lexical analyzer (compiler):</b> token seperti identifier, angka, dan keyword didefinisikan dengan regex, lalu dikompilasi menjadi DFA (alat seperti Lex/Flex).</li><li><b>Pencarian pola teks:</b> grep, validasi input form, dan find-replace memakai mesin regex.</li><li><b>Protokol jaringan sederhana:</b> alur handshake atau parser pesan dimodelkan sebagai finite state machine.</li></ul>
<div class="note">Batas: Tipe 3 tidak bisa menghitung. Bahasa seperti 0ⁿ1ⁿ butuh memori tak terbatas, sehingga masuk Tipe 2.</div>`;

/* ===== Router ===== */
const app=document.getElementById('app'),crumb=document.getElementById('crumb');
function route(){
 let p=location.hash.replace(/^#/,'');if(p==='/')p='';
 const r=R[p]||{t:'404',h:()=>'<h1>Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke beranda</a></p>'};
 const seg=p.split('/').filter(Boolean);
 document.body.dataset.a=seg[0]==='materi'&&seg[1]?seg[1]:'';
 let acc='',parts=[`<a href="#/">Beranda</a>`];
 seg.forEach((s,i)=>{acc+='/'+s;const t=(R[acc]||{}).t||s;parts.push(i===seg.length-1?`<b aria-current="page">${t}</b>`:`<a href="#${acc}">${t}</a>`)});
 crumb.innerHTML=p?parts.join('<i>/</i>'):'';
 app.innerHTML=r.h();if(r.init)r.init();
 document.title=(p?r.t+' | ':'')+'Portofolio';window.scrollTo(0,0);app.focus({preventScroll:true});
}
addEventListener('hashchange',route);route();
