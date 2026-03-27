// ============================================
// やすらぎ介護タクシー - メインJavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    // Back to top & Floating CTA
    const backToTop = document.getElementById('backToTop');
    const floatingCta = document.getElementById('floatingCta');
    if (window.scrollY > 400) {
      backToTop && backToTop.classList.add('show');
      floatingCta && floatingCta.classList.add('show');
    } else {
      backToTop && backToTop.classList.remove('show');
      floatingCta && floatingCta.classList.remove('show');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ===== MOBILE MENU =====
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');

  const openMenu = () => {
    menuBtn.classList.add('active');
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    menuBtn.classList.remove('active');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('show');
    document.body.style.overflow = '';
  };

  if (menuBtn) menuBtn.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) closeMenu();
    else openMenu();
  });
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);

  // Close menu on link click
  document.querySelectorAll('[data-close-menu]').forEach(el => {
    el.addEventListener('click', closeMenu);
  });

  // ===== SCROLL REVEAL =====
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  // ===== COUNTER ANIMATION =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, 0, target, 2000);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => {
    counterObserver.observe(el);
  });

  function animateCounter(el, start, end, duration) {
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
      const current = Math.floor(start + (end - start) * eased);
      el.textContent = current.toLocaleString('ja-JP');
      if (progress < 1) requestAnimationFrame(update);
      else {
        el.textContent = end.toLocaleString('ja-JP');
        el.classList.add('glow');
      }
    };
    requestAnimationFrame(update);
  }

  // ===== SMOOTH SCROLL for ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.getElementById('header').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
        closeMenu();
      }
    });
  });

  // ===== BACK TO TOP =====
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== NOTICE BAR TICKER DUPLICATE =====
  const ticker = document.querySelector('.notice-bar__ticker span');
  if (ticker) {
    ticker.textContent += '　　　' + ticker.textContent;
  }

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__nav-link');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => navObserver.observe(s));

  // ===== BLOG FILTER (for blog.html) =====
  const filterBtns = document.querySelectorAll('.blog-filter__btn');
  const blogCards = document.querySelectorAll('.blog-list__item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.category;
        blogCards.forEach(card => {
          if (cat === 'all' || card.dataset.category === cat) {
            card.style.display = '';
            setTimeout(() => card.classList.add('visible'), 50);
          } else {
            card.style.display = 'none';
            card.classList.remove('visible');
          }
        });
      });
    });
  }

  // ===== CONTACT FORM VALIDATION (for contact.html) =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let isValid = true;
      const fields = this.querySelectorAll('[required]');
      fields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });
      const emailField = this.querySelector('[type="email"]');
      if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        isValid = false;
        emailField.classList.add('error');
      }
      if (isValid) {
        showSuccessMessage();
      }
    });
    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('error'));
    });
  }

  function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    if (form && success) {
      form.style.display = 'none';
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // ===== BLOG DETAIL (for blog-detail.html) =====
  const urlParams = new URLSearchParams(window.location.search);
  const blogId = urlParams.get('id');
  if (blogId && document.getElementById('blogContent')) {
    loadBlogPost(parseInt(blogId));
  }

  // ===== PAGE-SPECIFIC INIT =====
  const path = window.location.pathname;
  if (path.includes('blog.html')) initBlogPage();
  if (path.includes('price.html')) initPricePage();
  if (path.includes('about.html')) initAboutPage();

  function initBlogPage() {
    // search functionality
    const searchInput = document.getElementById('blogSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        const q = this.value.toLowerCase();
        blogCards.forEach(card => {
          const title = card.querySelector('.blog-card__title')?.textContent.toLowerCase() || '';
          const body = card.querySelector('.blog-card__excerpt')?.textContent.toLowerCase() || '';
          if (!q || title.includes(q) || body.includes(q)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    }
  }
  function initPricePage() {}
  function initAboutPage() {}

});

// ===== BLOG DATA =====
const blogPosts = [
  {
    id: 1,
    title: '初めて介護タクシーを使う方へ〜準備から当日の流れまで〜',
    category: 'お役立ち情報',
    date: '2024年3月15日',
    author: '田中 健一（介護福祉士）',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=lSE5plqQQy%2B8MoGFrQYJS5vUbYnlU%2BjkonbxKpTf%2BsQ13ADetFks8kYttnqYPLS7mLddxiDHheKIF2Q0L1aQcA7Lj3WmsguK9CNVj9FbaK%2F7oi%2B3cZlI814nKzfO&u2=VwQuQaCM%2FpOGHGAw&width=2560',
    content: `
      <p>初めて介護タクシーを利用しようとお考えの方、どのように予約すればいいのか、当日はどんな流れになるのか不安に思っている方も多いのではないでしょうか。</p>
      <p>このブログでは、初めての方でも安心して介護タクシーをご利用いただけるよう、事前準備から当日の流れまでをわかりやすくご説明します。</p>
      <h2>介護タクシーを使う前の準備</h2>
      <p>まず、以下の情報を事前にご準備ください。</p>
      <ul>
        <li>ご利用日時・出発地・目的地</li>
        <li>ご利用者様のお体の状態（車いす使用の有無、ストレッチャー必要の有無など）</li>
        <li>介護保険証・障害者手帳（お持ちの場合）</li>
        <li>保険証・診察券（病院受診の場合）</li>
      </ul>
      <h2>予約から当日までの流れ</h2>
      <p><strong>STEP1. お電話またはメールでご連絡</strong></p>
      <p>まずはお気軽にご連絡ください。ご利用の目的、お体の状態、希望の日時などをお伺いします。この時点では予約確定ではありませんのでご安心ください。</p>
      <p><strong>STEP2. 料金のご案内・予約確定</strong></p>
      <p>概算料金をご説明した上で、ご予約を確定いたします。改めてご確認のご連絡をする場合もございます。</p>
      <p><strong>STEP3. 当日のお迎え</strong></p>
      <p>ご指定の時間・場所にお迎えに参ります。ドアの前までお出迎えし、乗降介助を行います。</p>
      <p><strong>STEP4. 目的地へ安全にお送り</strong></p>
      <p>安全運転で目的地までお送りします。院内付き添いが必要な場合はご相談ください。</p>
      <h2>よくある質問</h2>
      <p><strong>Q. 当日キャンセルはできますか？</strong></p>
      <p>A. 体調不良などやむを得ない場合はご連絡ください。できる限り柔軟に対応いたします。</p>
      <p><strong>Q. 家族も同乗できますか？</strong></p>
      <p>A. はい、ご家族の同乗は基本的に可能です（座席数による）。事前にお申し付けください。</p>
      <p>何かご不明な点があればお気軽にお問い合わせください。スタッフ一同、皆様のお役に立てるよう努めております。</p>
    `
  },
  {
    id: 2,
    title: '車いすで楽しむ春のお花見スポット〜関東近郊おすすめ5選〜',
    category: 'お出かけ情報',
    date: '2024年3月8日',
    author: '山田 さくら（訪問介護員）',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=Hx39oesMvpS%2Fvh0%2BdTm75JSwolQpRTitvzqpJ070y3llv1ibydC0DgvRWq0AS%2FWYwYa9plc7jYzAVLywHtGMUd9%2FiQIobMJbopov%2Fg20x0FYrfsGmrxP3YBGO8ZNwkHrPYQ%3D&u2=2iC4qejzCOplmUPU&width=2560',
    content: `
      <p>春といえばお花見！でも「車いすだから行けないかも…」と諦めていませんか？最近はバリアフリー化が進み、車いすでも楽しめるお花見スポットが増えています。</p>
      <p>今回は関東近郊のバリアフリー対応お花見スポットを5つご紹介します。もちろん、やすらぎ介護タクシーでお連れすることも可能です。</p>
      <h2>1. 新宿御苑（東京・新宿）</h2>
      <p>広大な敷地を誇る新宿御苑は、バリアフリー対応が充実しています。園内の主要なエリアは舗装されており、車いすでの移動が比較的容易です。桜の種類も多く、染井吉野から八重桜まで長期間楽しめます。</p>
      <h2>2. 上野恩賜公園（東京・上野）</h2>
      <p>上野公園も車いすでアクセスしやすいスポットです。公園内にはスロープや段差解消のための設備が整っており、桜の季節は特に賑わいます。近くに美術館や博物館もあり、お花見と合わせて楽しめます。</p>
      <h2>3. 昭和記念公園（東京・立川）</h2>
      <p>広大な国営公園で、バリアフリー対応が徹底されています。電動車いすの貸し出しサービスもあり、広い園内をゆっくり楽しめます。</p>
      <h2>4. 千鳥ヶ淵緑道（東京・千代田）</h2>
      <p>皇居周辺の千鳥ヶ淵は、水面に映える桜が絶景。緑道は舗装されており、車いすでも歩きやすい環境です。</p>
      <h2>5. さいたま市大宮公園（埼玉・さいたま）</h2>
      <p>関東を代表する花見の名所で、バリアフリー設備も充実。週末は混雑しますが、平日は比較的落ち着いて楽しめます。</p>
      <h2>介護タクシーで快適にお花見へ</h2>
      <p>やすらぎ介護タクシーでは、お花見スポットへの送迎はもちろん、現地での付き添いも対応しています。お気軽にご相談ください！</p>
    `
  },
  {
    id: 3,
    title: '介護保険で介護タクシーは使える？自費との違いを徹底解説',
    category: '制度・費用',
    date: '2024年2月28日',
    author: '鈴木 誠（代表 / 介護福祉士）',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=h8dbvA4f%2BzFDqlPmBXU54Jb5QoTOHyF003wHrmX%2FRBYiZ92zlTasZ%2BNree1NqvGI8rwJTbMQ2TkQ4XG3O2TWnJdVoiK7vGp1Z1uJxeUIv79xvAhB4Ctt9RgR1Al8TGJT6A%3D%3D&u2=7s20U7%2BR3BQ%2BpYpT&width=2560',
    content: `
      <p>介護タクシーを利用する際、「介護保険は使えるの？」という疑問をよくいただきます。今回は介護保険適用の介護タクシーと自費の介護タクシーの違いについて、わかりやすく解説します。</p>
      <h2>介護保険適用の「通院等乗降介助」とは</h2>
      <p>介護保険には「通院等乗降介助」という保険給付があります。これは、訪問介護の一環として、介護士が運転する車を使って通院等を支援するサービスです。</p>
      <p><strong>利用条件</strong></p>
      <ul>
        <li>要介護1〜5の認定を受けている方</li>
        <li>居宅サービス計画（ケアプラン）に組み込まれている</li>
        <li>介護保険指定事業所のサービスであること</li>
        <li>目的が通院・官公署への外出など限られた場合</li>
      </ul>
      <p><strong>費用の目安</strong></p>
      <p>1回あたりの介護サービス費の1割（所得によっては2〜3割）が自己負担となります。ただし、車の運賃（タクシー料金部分）は全額自己負担です。</p>
      <h2>自費の介護タクシーとは</h2>
      <p>介護保険が適用されない場合や、保険適用外の目的（買い物・観光・冠婚葬祭など）には、自費の介護タクシーをご利用いただけます。</p>
      <p><strong>自費介護タクシーの特徴</strong></p>
      <ul>
        <li>目的地・目的を問わず自由に利用できる</li>
        <li>要介護認定がなくても利用可能</li>
        <li>長距離・遠方の移送も対応</li>
        <li>旅行・観光への同行も可能</li>
      </ul>
      <h2>どちらを選べばいい？</h2>
      <p>通院目的で要介護認定を受けている方は、介護保険の利用を検討しましょう。ただし、介護保険の適用には条件があります。</p>
      <p>まずはケアマネジャーに相談するか、当社にお気軽にお問い合わせください。状況に合わせて最適なプランをご提案します。</p>
    `
  },
  {
    id: 4,
    title: '福祉車両の安全装備について〜スロープ・リフト・固定ベルトの使い方〜',
    category: '安全・車両',
    date: '2024年2月20日',
    author: '田中 健一（介護福祉士）',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=GSdj0Kw0v2rjUTTNUtdkBXMU7cyz9IvT4nNPa8nPtYVHhrFMQ5iEt0OXajHFEpFUYXixc89jNPl6BY4%2BklzLmS6uxukmd%2BVizoaug%2BnqEAO%2FElKSFdQaaLtrQOuCmDBl&u2=HojZ6pn%2F8HFbqTe3&width=2560',
    content: `
      <p>介護タクシーに使われる福祉車両には、一般のタクシーとは異なる様々な安全装備が搭載されています。今回は主な安全装備についてご紹介します。</p>
      <h2>スロープ（傾斜板）</h2>
      <p>車両後部または側面に設置された斜面板です。車いすのままスムーズに乗降できます。電動スロープと手動スロープがあり、当社の車両はすべて電動スロープを採用しています。</p>
      <h2>リフト（昇降装置）</h2>
      <p>スロープでは対応が難しい段差でも、リフトを使えば安全に乗降できます。電動式で操作が簡単、ストレッチャー対応の車両にも搭載されています。</p>
      <h2>車いす固定ベルト</h2>
      <p>乗車後、車いすが動かないよう4点式の固定ベルトでしっかり固定します。走行中の揺れでも車いすが動かず安全です。</p>
      <h2>シートベルト・体幹ベルト</h2>
      <p>乗客の体をシートに固定するベルトです。体の状態に合わせて適切なベルトを使用します。</p>
      <h2>ご利用者様へのお願い</h2>
      <p>安全のため、乗降時は必ずスタッフの介助のもとで行ってください。固定ベルトの着用も必ずお願いします。</p>
    `
  },
  {
    id: 5,
    title: '透析患者様の送迎サービス〜安心して通院するために〜',
    category: 'お役立ち情報',
    date: '2024年2月10日',
    author: '鈴木 誠（代表 / 介護福祉士）',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=4xLwartZoE9jG7dJJskADoafvU1X3fD%2BwBSZ3%2FI7EH%2BcuhW9s%2FM%2FC%2BBuirr7LwdMHARPI0xAr53C60W6fVfSxIRuS0jIC3NK1o0Qq%2BHr4bO9rMyJp9e8yU1YRM7MphNrZFVEP9cmKwq0YZM6WwIJH14KOUI4PjQu2NBeRKaQxwCYfIANq7UHgn7c8qY%3D&u2=Zj2idSwbPxtfShR1&width=2560',
    content: `
      <p>週に2〜3回、透析のために通院されている患者様やご家族の方も多くいらっしゃいます。長期にわたる通院は体力的にも精神的にも大変なものです。</p>
      <p>やすらぎ介護タクシーでは、透析患者様の定期送迎に特化したサービスを提供しています。</p>
      <h2>透析送迎サービスの特徴</h2>
      <p><strong>定期予約・優先対応</strong></p>
      <p>毎回の予約の手間を省くため、定期的なご利用の方には固定の曜日・時間で優先予約をお取りします。</p>
      <p><strong>体調に合わせた対応</strong></p>
      <p>透析後はお体が非常に疲れている状態です。乗降介助をしっかり行い、車内でゆっくりお休みいただけるよう配慮します。</p>
      <p><strong>病院スタッフとの連携</strong></p>
      <p>必要に応じて病院スタッフとの連携も可能です。体調変化があった場合もすぐに対応します。</p>
      <h2>料金について</h2>
      <p>定期利用の方には特別料金プランもご用意しています。月額プランや回数券など、ご利用スタイルに合わせてご提案します。</p>
      <p>まずはお気軽にお問い合わせください！</p>
    `
  },
  {
    id: 6,
    title: '年末年始の特別営業のお知らせ',
    category: 'お知らせ',
    date: '2024年1月15日',
    author: 'スタッフ一同',
    thumbnail: 'https://sspark.genspark.ai/cfimages?u1=9zUz0GXBtcErw3OkehXKI6vQCPJHjPBBhK8QGwfw%2Fo1wJAaRjQuxXmgSLn3UgO%2FbZX1igIs%3D&u2=mtU%2BW0cXcW22bgxh&width=2560',
    content: `
      <p>平素よりやすらぎ介護タクシーをご利用いただき、誠にありがとうございます。</p>
      <p>年末年始の営業についてお知らせします。</p>
      <h2>年末年始の営業時間</h2>
      <p>やすらぎ介護タクシーは、年末年始も通常通り営業いたします。</p>
      <ul>
        <li>12月31日（大晦日）：通常通り 6:00〜23:00</li>
        <li>1月1日（元日）：通常通り 6:00〜23:00</li>
        <li>1月2日〜3日：通常通り 6:00〜23:00</li>
      </ul>
      <h2>ご予約について</h2>
      <p>年末年始は予約が集中する場合があります。お早めにご予約いただくようお願いいたします。</p>
      <p>緊急の場合は、お電話にてご相談ください。できる限り対応いたします。</p>
      <p>本年も大変お世話になりました。来年もどうぞよろしくお願いいたします。</p>
    `
  }
];

function loadBlogPost(id) {
  const post = blogPosts.find(p => p.id === id);
  if (!post) return;
  const titleEl = document.getElementById('blogTitle');
  const dateEl = document.getElementById('blogDate');
  const catEl = document.getElementById('blogCategory');
  const authorEl = document.getElementById('blogAuthor');
  const imgEl = document.getElementById('blogThumbnail');
  const contentEl = document.getElementById('blogContent');
  if (titleEl) titleEl.textContent = post.title;
  if (dateEl) dateEl.textContent = post.date;
  if (catEl) catEl.textContent = post.category;
  if (authorEl) authorEl.textContent = post.author;
  if (imgEl) { imgEl.src = post.thumbnail; imgEl.alt = post.title; }
  if (contentEl) contentEl.innerHTML = post.content;
  document.title = `${post.title} | やすらぎ介護タクシー`;

  // Load related posts
  const relatedContainer = document.getElementById('relatedPosts');
  if (relatedContainer) {
    const related = blogPosts.filter(p => p.id !== id).slice(0, 3);
    relatedContainer.innerHTML = related.map(p => `
      <a href="blog-detail.html?id=${p.id}" class="blog-card">
        <div class="blog-card__img-wrap">
          <img src="${p.thumbnail}" alt="${p.title}" class="blog-card__img" loading="lazy">
          <span class="blog-card__category">${p.category}</span>
        </div>
        <div class="blog-card__body">
          <time class="blog-card__date">${p.date}</time>
          <h3 class="blog-card__title">${p.title}</h3>
        </div>
      </a>
    `).join('');
  }
}

// Export blog posts for use in blog.html
window.blogPosts = blogPosts;
