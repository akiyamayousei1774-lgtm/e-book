// This file is intentionally structured as a single HTML file for design preview purposes,
// as per the user's specific request. It does not follow standard Next.js/React component structure.
export default function Home() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
    <!DOCTYPE html>
    <html lang="ja">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>MyStory Design Preview</title>
        <!-- Google Fonts (Noto Serif JP) -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet">
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        <!-- Icons -->
        <script src="https://unpkg.com/lucide@latest"></script>
        <style>
            /* カスタム設定 */
            body { font-family: 'Noto Sans JP', sans-serif; background-color: #FDFCF8; color: #5A4D41; transition: background-color 0.5s; }
            h1, h2, h3, .serif { font-family: 'Noto Serif JP', serif; }
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            
            /* 表示切り替え用タブのデザイン */
            .preview-tab {
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0,0,0,0.8);
                padding: 8px;
                border-radius: 50px;
                display: flex;
                gap: 8px;
                z-index: 9999;
                backdrop-filter: blur(10px);
            }
            .tab-btn {
                padding: 8px 20px;
                border-radius: 40px;
                color: #aaa;
                cursor: pointer;
                font-size: 12px;
                font-weight: bold;
                transition: all 0.3s;
            }
            .tab-btn.active {
                background: white;
                color: black;
            }
            
            /* ページ切り替えアニメーション */
            .page-view { display: none; opacity: 0; transition: opacity 0.3s; }
            .page-view.active { display: block; opacity: 1; }
    
            /* 3D Book Effect */
            .book-mockup {
                perspective: 1000px;
            }
            .book-page {
                transform: rotateY(-5deg) rotateX(5deg);
                transition: transform 0.5s ease;
                box-shadow: 20px 20px 60px rgba(0,0,0,0.1);
            }
            .book-page:hover {
                transform: rotateY(0) rotateX(0);
            }
        </style>
    </head>
    <body>
    
        <!-- ========================================== -->
        <!-- PAGE 1: トップページ (学習メリット強調) -->
        <!-- ========================================== -->
        <div id="page-top" class="page-view active">
            
            <!-- 背景装飾 -->
            <div class="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
                <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl"></div>
                <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50/40 rounded-full blur-3xl"></div>
            </div>
    
            <!-- ヘッダー -->
            <header class="fixed top-0 w-full z-50 bg-[#FDFCF8]/90 backdrop-blur-sm border-b border-stone-100">
                <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div class="flex items-center gap-2 serif text-2xl font-bold tracking-wider text-[#5A4D41]">
                        <i data-lucide="book-open" class="w-6 h-6 text-orange-500"></i>
                        <span>MyStory</span>
                    </div>
                    <button class="text-xs font-bold border border-stone-200 px-4 py-2 rounded-full hover:bg-stone-50 transition-colors">
                        ログイン
                    </button>
                </div>
            </header>
    
            <main class="pt-32 pb-24">
                <!-- ヒーローセクション -->
                <section class="max-w-4xl mx-auto px-6 text-center mb-24">
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-100 shadow-sm mb-8">
                        <i data-lucide="graduation-cap" class="w-4 h-4 text-orange-500"></i>
                        <span class="text-xs font-bold tracking-widest text-stone-500 uppercase">Active Learning Book</span>
                    </div>
                    
                    <h1 class="serif text-4xl md:text-6xl leading-[1.3] font-medium mb-8 text-[#4A3F35]">
                        「自分の物語」だから、<br>
                        <span class="relative inline-block">
                            <span class="relative z-10 text-orange-600">英語がもっと好きになる</span>
                            <span class="absolute bottom-3 left-0 w-full h-3 bg-orange-200/50 -z-0 -rotate-1"></span>
                        </span>
                        。
          </h1>
                    
                    <p class="text-stone-500 text-lg leading-loose max-w-xl mx-auto mb-12">
                        お子様の名前が入る、世界に一冊のバイリンガル絵本。<br>
                        主人公になって冒険することで、英語を「勉強」ではなく<br>
                        「ワクワクする体験」に変えます。
                    </p>
                </section>
    
                <!-- 英語学習メリットセクション -->
                <section class="max-w-5xl mx-auto px-6 mb-32">
                    <div class="text-center mb-12">
                        <h2 class="serif text-3xl font-bold text-[#4A3F35] mb-4">英語脳が育つ、3つの魔法</h2>
                        <p class="text-stone-500">MyStoryには、子供が夢中で学びたくなる仕掛けがあります</p>
                    </div>
    
                    <div class="grid md:grid-cols-3 gap-8">
                        <!-- Feature 1 -->
                        <div class="bg-white p-8 rounded-[2rem] shadow-sm border border-orange-50 text-center hover:-translate-y-1 transition-transform duration-300">
                            <div class="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                😲
                            </div>
                            <h3 class="serif text-xl font-bold mb-3 text-[#4A3F35]">名前が入るから<br>夢中になれる</h3>
                            <p class="text-stone-500 text-sm leading-relaxed">
                                「自分の名前」が出てくるだけで、子供の集中力は段違い。物語の世界に入り込むことで、英語を「自分事」として吸収します。
                            </p>
                        </div>
                        <!-- Feature 2 -->
                        <div class="bg-white p-8 rounded-[2rem] shadow-sm border border-blue-50 text-center hover:-translate-y-1 transition-transform duration-300">
                             <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i data-lucide="volume-2" class="w-8 h-8"></i>
                            </div>
                            <h3 class="serif text-xl font-bold mb-3 text-[#4A3F35]">耳から育てる<br>ネイティブ発音</h3>
                            <p class="text-stone-500 text-sm leading-relaxed">
                                全ての絵本に音声QRコード付き。読み聞かせに自信がなくても大丈夫。プロのようなAI音声が、正しい発音をお届けします。
                            </p>
                        </div>
                        <!-- Feature 3 -->
                        <div class="bg-white p-8 rounded-[2rem] shadow-sm border border-green-50 text-center hover:-translate-y-1 transition-transform duration-300">
                             <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i data-lucide="languages" class="w-8 h-8"></i>
                            </div>
                            <h3 class="serif text-xl font-bold mb-3 text-[#4A3F35]">自然に理解できる<br>日英バイリンガル</h3>
                            <p class="text-stone-500 text-sm leading-relaxed">
                                英語と日本語がセットで書かれているので、意味を推測しながら読み進められます。「わからない」というストレスを防ぎます。
                            </p>
                        </div>
                    </div>
                </section>
    
                <!-- ★★★ ここに追加: 絵本の完成イメージ (デザイン確認用) ★★★ -->
                <section class="bg-white py-24 mb-24 border-y border-stone-100">
                    <div class="max-w-6xl mx-auto px-6">
                        <div class="grid md:grid-cols-2 gap-16 items-center">
                            
                            <!-- 左側: PDFモックアップ -->
                            <div class="book-mockup relative">
                                <div class="book-page relative bg-white aspect-[1.414/1] rounded-2xl border-4 border-stone-100 overflow-hidden">
                                    <!-- 絵本の中身 -->
                                    <div class="h-[75%] w-full relative">
                                        <img src="https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover">
                                    </div>
                                    <div class="h-[25%] bg-[#FDFCF8] p-6 flex justify-between items-center border-t border-stone-100">
                                        <div>
                                            <p class="serif font-bold text-xl text-stone-800 mb-1">Hello, Leo!</p>
                                            <p class="serif text-sm text-stone-500">こんにちは、レオくん！</p>
                                        </div>
                                        <div class="w-12 h-12 bg-stone-800 rounded-lg flex items-center justify-center">
                                            <i data-lucide="volume-2" class="w-6 h-6 text-white"></i>
                                        </div>
                                    </div>
                                    <!-- PDFバッジ -->
                                    <div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                                        <i data-lucide="file-text" class="w-3 h-3"></i> PDF DATA
                                    </div>
                                </div>
                                <!-- 影 -->
                                <div class="absolute -bottom-6 left-4 w-[90%] h-4 bg-black/10 blur-xl rounded-[50%] -z-10"></div>
                            </div>
    
                            <!-- 右側: 説明テキスト -->
                            <div class="space-y-8">
                                <div>
                                    <h2 class="serif text-3xl font-bold text-[#4A3F35] mb-4">こんな絵本が届きます</h2>
                                    <p class="text-stone-500 leading-loose">
                                        注文完了後、<span class="font-bold text-orange-600 bg-orange-50 px-1">即日メール</span>でPDFファイルが届きます。<br>
                                        日本語と英語の両方が書かれているので、学習効果も抜群です。
                                    </p>
                                </div>
    
                                <div class="space-y-4">
                                    <div class="flex items-center gap-4 p-4 bg-[#FDFCF8] rounded-xl border border-stone-100">
                                        <div class="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 shrink-0">
                                            <i data-lucide="smartphone" class="w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h4 class="font-bold text-stone-700">スマホ・タブレットで</h4>
                                            <p class="text-xs text-stone-400">いつでもどこでも、寝かしつけにも最適。</p>
                                        </div>
                                    </div>
                                    
                                    <div class="flex items-center gap-4 p-4 bg-[#FDFCF8] rounded-xl border border-stone-100">
                                        <div class="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 shrink-0">
                                            <i data-lucide="printer" class="w-6 h-6"></i>
                                        </div>
                                        <div>
                                            <h4 class="font-bold text-stone-700">印刷して、本にする</h4>
                                            <p class="text-xs text-stone-400">A4サイズで印刷可能。お子様と工作も楽しめます。</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
    
                        </div>
                    </div>
                </section>
    
                <!-- 商品一覧 -->
                <section class="mb-24 pl-6 md:pl-[max(2rem,calc((100vw-72rem)/2))] overflow-hidden">
                    <div class="flex items-end justify-between pr-6 md:pr-[max(2rem,calc((100vw-72rem)/2))] mb-10 max-w-6xl mx-auto">
                        <div>
                            <h2 class="serif text-3xl font-bold text-[#4A3F35] mb-2">Choose Your Story</h2>
                            <p class="text-stone-400">お子様の興味に合わせて選んでください</p>
                        </div>
                        <div class="hidden md:flex gap-2 text-stone-300 items-center">
                            <span class="text-xs font-bold uppercase tracking-widest">Scroll</span>
                            <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </div>
                    </div>
    
                    <div class="flex gap-8 overflow-x-auto pb-12 pt-4 px-4 snap-x snap-mandatory scrollbar-hide -ml-4">
                        <!-- 1. Robot -->
                        <div onclick="openStory('robot')" class="snap-center shrink-0 w-[280px] md:w-[320px] group cursor-pointer">
                            <div class="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 bg-white">
                                <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                <div class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700 backdrop-blur">Sci-Fi</div>
                                <div class="absolute bottom-4 right-4 px-3 py-1 rounded-full text-sm font-bold bg-white text-stone-800 shadow-sm">¥500</div>
                            </div>
                            <div class="px-2">
                                <h3 class="serif text-2xl font-bold text-[#4A3F35] group-hover:text-orange-600 transition-colors mb-2">The Robot Friend</h3>
                                <p class="text-stone-500 text-sm leading-relaxed">ロボットとの友情を描く、未来の冒険物語。</p>
                            </div>
                        </div>
    
                        <!-- ... 他のカードも同じ ... -->
                        <!-- 2. Dino -->
                        <div onclick="openStory('dino')" class="snap-center shrink-0 w-[280px] md:w-[320px] group cursor-pointer">
                            <div class="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 bg-white">
                                <img src="https://images.unsplash.com/photo-1552244215-f0541d7b1803?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                <div class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green-100 text-green-700 backdrop-blur">Adventure</div>
                                <div class="absolute bottom-4 right-4 px-3 py-1 rounded-full text-sm font-bold bg-white text-stone-800 shadow-sm">¥500</div>
                            </div>
                            <div class="px-2">
                                <h3 class="serif text-2xl font-bold text-[#4A3F35] group-hover:text-orange-600 transition-colors mb-2">Dino Adventure</h3>
                                <p class="text-stone-500 text-sm leading-relaxed">恐竜時代へタイムスリップ！勇気を学ぶ物語。</p>
                            </div>
                        </div>
    
                        <!-- 3. Animal -->
                        <div onclick="openStory('animal')" class="snap-center shrink-0 w-[280px] md:w-[320px] group cursor-pointer">
                            <div class="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 bg-white">
                                <img src="https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                <div class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700 backdrop-blur">Nature</div>
                                <div class="absolute bottom-4 right-4 px-3 py-1 rounded-full text-sm font-bold bg-white text-stone-800 shadow-sm">¥500</div>
                            </div>
                            <div class="px-2">
                                <h3 class="serif text-2xl font-bold text-[#4A3F35] group-hover:text-orange-600 transition-colors mb-2">Forest Party</h3>
                                <p class="text-stone-500 text-sm leading-relaxed">動物たちとの秘密のパーティーへようこそ。</p>
                            </div>
                        </div>
    
                        <!-- 4. Princess -->
                        <div onclick="openStory('princess')" class="snap-center shrink-0 w-[280px] md:w-[320px] group cursor-pointer">
                            <div class="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 bg-white">
                                <img src="https://images.unsplash.com/photo-1526655735389-8a6295d54742?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                <div class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-100 text-pink-700 backdrop-blur">Fantasy</div>
                                <div class="absolute bottom-4 right-4 px-3 py-1 rounded-full text-sm font-bold bg-white text-stone-800 shadow-sm">¥500</div>
                            </div>
                            <div class="px-2">
                                <h3 class="serif text-2xl font-bold text-[#4A3F35] group-hover:text-orange-600 transition-colors mb-2">Magic Castle</h3>
                                <p class="text-stone-500 text-sm leading-relaxed">魔法のお城での舞踏会。夢を叶える物語。</p>
                            </div>
                        </div>
                        
                        <div class="w-4 shrink-0 md:w-[calc((100vw-72rem)/2)]"></div>
                    </div>
                </section>
            </main>
        </div>
    
        <!-- ... (Purchase Page remains same) ... -->
        <!-- 簡易化のため購入ページ部分は変更なし (上のJSで制御) -->
        <div id="page-create" class="page-view bg-white transition-colors duration-500">
            <!-- ... (Header) ... -->
            <header class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-white/20 h-20 flex items-center transition-colors duration-500" id="detail-header">
                <div class="max-w-6xl mx-auto px-6 w-full flex items-center justify-between">
                    <button onclick="switchTab('page-top')" class="inline-flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors font-bold text-sm group">
                         <div class="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                             <i data-lucide="arrow-left" class="w-4 h-4"></i>
                         </div>
                        <span>一覧に戻る</span>
                    </button>
                    <div class="hidden md:flex items-center gap-2 serif font-bold tracking-wider text-stone-400">
                        <i data-lucide="book-open" class="w-5 h-5"></i>
                        <span>MyStory</span>
                    </div>
                </div>
            </header>
            <!-- ... (Content) ... -->
            <div class="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20 grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                 <!-- 左側: 絵本詳細 -->
                <div class="sticky top-32 hidden md:block">
                    <div class="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl mb-8 border-8 border-white transform -rotate-1 transition-transform hover:rotate-0">
                        <img id="detail-image" src="" class="w-full h-full object-cover transition-opacity duration-500">
                        <div id="detail-tag" class="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/90 backdrop-blur shadow-sm flex items-center gap-2">
                           TAG
                        </div>
                    </div>
                    <h1 id="detail-title" class="serif text-4xl md:text-5xl font-bold mb-6 text-[#4A3F35] leading-tight">Title</h1>
                    <p id="detail-desc" class="text-stone-500 text-lg leading-loose mb-8">Description</p>
    
                    <!-- 特徴カード (4つ) -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white flex flex-col items-center text-center gap-2">
                            <div class="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500">
                                <i data-lucide="mail" class="w-5 h-5"></i>
                            </div>
                            <div class="font-bold text-stone-700 text-sm">即日メール納品</div>
                            <div class="text-xs text-stone-400 leading-tight">今日から英語学習を<br>スタートできます</div>
                        </div>
                        <div class="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white flex flex-col items-center text-center gap-2">
                            <div class="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500">
                                <i data-lucide="languages" class="w-5 h-5"></i>
                            </div>
                            <div class="font-bold text-stone-700 text-sm">日英バイリンガル</div>
                            <div class="text-xs text-stone-400 leading-tight">英語と日本語がセット。<br>意味が自然に入ります</div>
                        </div>
                        <div class="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white flex flex-col items-center text-center gap-2">
                            <div class="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500">
                                <i data-lucide="volume-2" class="w-5 h-5"></i>
                            </div>
                            <div class="font-bold text-stone-700 text-sm">音声QR付き</div>
                            <div class="text-xs text-stone-400 leading-tight">ネイティブの発音を<br>マネするだけ</div>
                        </div>
                        <div class="bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white flex flex-col items-center text-center gap-2">
                            <div class="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500">
                                <i data-lucide="printer" class="w-5 h-5"></i>
                            </div>
                            <div class="font-bold text-stone-700 text-sm">印刷して本に</div>
                            <div class="text-xs text-stone-400 leading-tight">ご家庭で印刷して<br>読み聞かせ教材に</div>
                        </div>
                    </div>
                </div>
                <!-- 右側: フォーム -->
                <div class="bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white">
                    <div class="mb-10">
                        <span id="detail-badge" class="font-bold text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-stone-100">
                            Create Your Story
                        </span>
                        <div class="flex items-end justify-between mt-4">
                             <h2 class="serif text-2xl md:text-3xl font-bold text-[#4A3F35]">情報を入力</h2>
                             <span class="text-xl font-bold text-stone-800 bg-stone-100 px-4 py-1 rounded-full">¥500</span>
                        </div>
                        <p class="text-stone-400 text-sm mt-2">入力したお名前が、物語の中に登場します。</p>
                    </div>
    
                    <div class="space-y-6">
                        <div class="group">
                            <label class="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ml-4">Child's Name (English)</label>
                            <input type="text" placeholder="Ex. Leo" class="w-full bg-stone-50 border-2 border-transparent rounded-2xl px-6 py-4 text-lg serif focus:bg-white transition-all outline-none">
                        </div>
                        <div class="group">
                            <label class="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ml-4">お子様のお名前 (日本語)</label>
                            <input type="text" placeholder="例：れお" class="w-full bg-stone-50 border-2 border-transparent rounded-2xl px-6 py-4 text-lg serif focus:bg-white transition-all outline-none">
                        </div>
                        <div class="group">
                            <label class="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ml-4">お届け先 Email</label>
                            <input type="email" placeholder="your@email.com" class="w-full bg-stone-50 border-2 border-transparent rounded-2xl px-6 py-4 text-lg transition-all outline-none">
                        </div>
    
                        <button id="detail-btn" class="w-full py-5 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-8">
                            <i data-lucide="credit-card" class="w-5 h-5"></i>
                            ¥500で購入する
                        </button>
                    </div>
                </div>
            </div>
        </div>
    
        <!-- プレビュー切り替えタブ -->
        <div class="preview-tab">
            <div onclick="switchTab('page-top')" class="tab-btn active" id="btn-top">TOPページ</div>
            <div onclick="switchTab('page-create')" class="tab-btn" id="btn-create">購入ページ</div>
    </div>
    
        <script>
            lucide.createIcons();
    
            // 商品データ定義
            const STORIES = {
                robot: {
                    title: 'The Robot Friend',
                    desc: '主人公は、壊れかけた古いロボットを見つけます。二人で力を合わせて修理し、宇宙への冒険に出発！「ものを大切にする心」と「友情」を育む、心温まるSFストーリーです。',
                    tag: 'Sci-Fi',
                    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
                    color: 'bg-blue-50',
                    textColor: 'text-blue-600',
                    btnColor: 'bg-gradient-to-r from-blue-500 to-cyan-400'
                },
                dino: {
                    title: 'Dino Adventure',
                    desc: 'ある日、裏庭で不思議なトンネルを見つけた主人公。抜けた先はなんと恐竜時代！ティラノサウルスに追いかけられたり、トリケラトプスと仲良くなったり。勇気凛々、大冒険の始まりです。',
                    tag: 'Adventure',
                    image: 'https://images.unsplash.com/photo-1552244215-f0541d7b1803?auto=format&fit=crop&w=800&q=80',
                    color: 'bg-green-50',
                    textColor: 'text-green-600',
                    btnColor: 'bg-gradient-to-r from-green-500 to-emerald-400'
                },
                animal: {
                    title: 'Forest Party',
                    desc: '森の動物たちから「秘密の招待状」が届きました。リス、ウサギ、キツネ...みんなで準備するサプライズパーティー。自然への親しみと、協調性を育む優しい物語です。',
                    tag: 'Nature',
                    image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80',
                    color: 'bg-orange-50',
                    textColor: 'text-orange-600',
                    btnColor: 'bg-gradient-to-r from-orange-500 to-amber-400'
                },
                princess: {
                    title: 'Magic Castle',
                    desc: '魔法の鏡に導かれて、お城の舞踏会へ。でもドレスがない！そんな時、魔法使いのおばあさんが現れて...。「信じる心」が奇跡を起こす、キラキラ輝くプリンセスストーリー。',
                    tag: 'Fantasy',
                    image: 'https://images.unsplash.com/photo-1526655735389-8a6295d54742?auto=format&fit=crop&w=800&q=80',
                    color: 'bg-pink-50',
                    textColor: 'text-pink-600',
                    btnColor: 'bg-gradient-to-r from-pink-500 to-rose-400'
                }
            };
    
            // ストーリー選択時の処理
            function openStory(storyId) {
                const story = STORIES[storyId];
                if (!story) return;
    
                // DOMの書き換え
                document.getElementById('detail-image').src = story.image;
                document.getElementById('detail-title').innerText = story.title;
                document.getElementById('detail-desc').innerText = story.desc;
                document.getElementById('detail-tag').innerText = story.tag;
                
                // 色の変更
                const page = document.getElementById('page-create');
                page.className = \`page-view active \${story.color} transition-colors duration-500\`;
                
                const tag = document.getElementById('detail-tag');
                tag.className = \`absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/90 backdrop-blur shadow-sm flex items-center gap-2 \${story.textColor}\`;
    
                const badge = document.getElementById('detail-badge');
                badge.className = \`font-bold text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-stone-100 \${story.textColor}\`;
    
                const btn = document.getElementById('detail-btn');
                btn.className = \`w-full py-5 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-8 \${story.btnColor}\`;
    
                // 画面切り替え
                switchTab('page-create');
            }
    
            function switchTab(pageId) {
                document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
                document.getElementById(pageId).classList.add('active');
                document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
                
                if(pageId === 'page-top') {
                    document.getElementById('btn-top').classList.add('active');
                    document.body.style.backgroundColor = '#FDFCF8'; // Top背景
                } else {
                    document.getElementById('btn-create').classList.add('active');
                    // 購入ページの背景色は openStory 内で設定されるのでここでは維持
                }
                window.scrollTo(0,0);
            }
        </script>
    </body>
    </html>
    `}} />
  );
}
