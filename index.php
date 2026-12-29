<?php
// TOEIC Spark - chạy bằng PHP/XAMPP, không cần database.
$questionsFile = __DIR__ . '/data/questions.json';
$questions = json_decode(file_get_contents($questionsFile), true);
if (!is_array($questions)) { http_response_code(500); exit('Không đọc được ngân hàng câu hỏi.'); }
?>
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#6657e8">
  <title>TOEIC Spark — Learn smarter</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
<div class="app-shell">
  <aside class="sidebar" id="sidebar">
    <a class="brand" href="#" data-view="dashboard"><span class="brand-mark">✦</span><span>TOEIC<span class="brand-light">Spark</span><small>YOUR DAILY ENGLISH BOOST</small></span></a>
    <div class="side-label">MENU</div>
    <button class="nav-item active" data-view="dashboard"><span>⌂</span> Tổng quan</button>
    <button class="nav-item" data-view="practice"><span>✎</span> Luyện tập</button>
    <button class="nav-item" data-view="listening"><span>♫</span> Listening</button>
    <button class="nav-item" data-view="reading"><span>▤</span> Reading</button>
    <button class="nav-item" data-view="vocabulary"><span>▣</span> Từ vựng</button>
    <button class="nav-item" data-view="mock"><span>◷</span> Thi thử nhanh</button>
    <div class="sidebar-bottom"><div class="mini-streak">🔥 <b id="streak">0</b> ngày học liên tiếp</div><p>Small steps. Big score.</p></div>
  </aside>
  <main class="main">
    <header class="topbar">
      <button class="mobile-menu" id="menuToggle" aria-label="Mở menu">☰</button>
      <div><span class="eyebrow">WEDNESDAY • YOUR LEARNING SPACE</span><h1 id="pageTitle">Chào bạn! 👋</h1></div>
      <div class="top-actions"><span class="level-pill">🎯 Goal: 650–750</span><div class="avatar">S</div></div>
    </header>
    <section id="dashboardView" class="view">
      <div class="hero">
        <div class="hero-copy"><span class="hero-tag">✨ YOUR TOEIC JOURNEY STARTS HERE</span><h2>Học đều mỗi ngày,<br><em>tự tin chinh phục TOEIC!</em></h2><p>Luyện nghe, đọc và mở rộng vốn từ vựng theo phong cách đề thi TOEIC.</p><button class="primary-btn" data-view="practice">Bắt đầu học ngay <span>→</span></button></div>
        <div class="hero-art"><div class="art-circle"></div><div class="book">📚</div><div class="spark s1">✦</div><div class="spark s2">✧</div><div class="art-note">You can<br>do it!</div></div>
      </div>
      <div class="section-heading"><div><span class="eyebrow">YOUR OVERVIEW</span><h2>Tổng quan học tập</h2></div><span class="muted">Dữ liệu được lưu trên thiết bị này</span></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon purple">✎</div><div><span class="stat-label">Câu đã luyện</span><strong id="totalAnswered">0</strong><small>Tổng số câu đã trả lời</small></div></div>
        <div class="stat-card"><div class="stat-icon green">✓</div><div><span class="stat-label">Độ chính xác</span><strong id="accuracy">0%</strong><small>Tỷ lệ câu trả lời đúng</small></div></div>
        <div class="stat-card"><div class="stat-icon orange">🔥</div><div><span class="stat-label">Ngày học</span><strong id="daysLearned">0</strong><small>Số ngày đã học</small></div></div>
      </div>
      <div class="section-heading"><div><span class="eyebrow">CHOOSE YOUR PRACTICE</span><h2>Hôm nay bạn muốn học gì?</h2></div></div>
      <div class="feature-grid">
        <button class="feature-card fc-purple" data-view="listening"><span class="feature-emoji">🎧</span><span class="feature-title">Listening</span><span>Nghe và chọn đáp án</span><b>4 Parts · Luyện nghe →</b></button>
        <button class="feature-card fc-blue" data-view="reading"><span class="feature-emoji">📖</span><span class="feature-title">Reading</span><span>Ngữ pháp và đọc hiểu</span><b>3 Parts · Luyện đọc →</b></button>
        <button class="feature-card fc-orange" data-view="vocabulary"><span class="feature-emoji">🧠</span><span class="feature-title">Vocabulary</span><span>Học từ vựng TOEIC</span><b>Flash practice →</b></button>
        <button class="feature-card fc-green" data-view="mock"><span class="feature-emoji">⏱️</span><span class="feature-title">Quick Test</span><span>Kiểm tra kiến thức</span><b>10 câu ngẫu nhiên →</b></button>
      </div>
      <div class="tip-banner"><span>💡</span><div><b>Study tip of the day</b><p>Hãy ghi lại từ mới trong ngữ cảnh của câu. Ôn tập ngắn nhưng đều đặn sẽ hiệu quả hơn học dồn.</p></div></div>
    </section>
    <section id="practiceView" class="view hidden"><div class="section-heading"><div><span class="eyebrow">PRACTICE ZONE</span><h2>Chọn nội dung luyện tập</h2><p class="muted">Chọn một kỹ năng để bắt đầu.</p></div></div><div class="feature-grid"><button class="feature-card fc-purple" data-view="listening"><span class="feature-emoji">🎧</span><span class="feature-title">Listening</span><span>Part 1–4</span><b>Bắt đầu →</b></button><button class="feature-card fc-blue" data-view="reading"><span class="feature-emoji">📖</span><span class="feature-title">Reading</span><span>Part 5–7</span><b>Bắt đầu →</b></button><button class="feature-card fc-orange" data-view="vocabulary"><span class="feature-emoji">🧠</span><span class="feature-title">Vocabulary</span><span>Từ vựng công sở</span><b>Bắt đầu →</b></button><button class="feature-card fc-green" data-view="mock"><span class="feature-emoji">⏱️</span><span class="feature-title">Quick Test</span><span>10 câu tổng hợp</span><b>Bắt đầu →</b></button></div></section>
    <section id="listeningView" class="view hidden"><div class="section-heading"><div><span class="eyebrow">LISTENING SKILL</span><h2>🎧 Luyện nghe TOEIC</h2><p class="muted">Nghe câu nói bằng giọng đọc của thiết bị, sau đó chọn đáp án.</p></div></div><div class="filter-row"><span>Chọn phần:</span><button class="chip selected" data-filter="all" data-kind="listening">Tất cả</button><button class="chip" data-filter="Part 1" data-kind="listening">Part 1</button><button class="chip" data-filter="Part 2" data-kind="listening">Part 2</button><button class="chip" data-filter="Part 3" data-kind="listening">Part 3</button><button class="chip" data-filter="Part 4" data-kind="listening">Part 4</button></div><div id="listeningQuiz"></div></section>
    <section id="readingView" class="view hidden"><div class="section-heading"><div><span class="eyebrow">READING SKILL</span><h2>📖 Luyện đọc TOEIC</h2><p class="muted">Luyện ngữ pháp, hoàn thành văn bản và đọc hiểu.</p></div></div><div class="filter-row"><span>Chọn phần:</span><button class="chip selected" data-filter="all" data-kind="reading">Tất cả</button><button class="chip" data-filter="Part 5" data-kind="reading">Part 5</button><button class="chip" data-filter="Part 6" data-kind="reading">Part 6</button><button class="chip" data-filter="Part 7" data-kind="reading">Part 7</button></div><div id="readingQuiz"></div></section>
    <section id="vocabularyView" class="view hidden"><div class="section-heading"><div><span class="eyebrow">BUILD YOUR VOCABULARY</span><h2>🧠 Từ vựng TOEIC</h2><p class="muted">Chọn nghĩa tiếng Việt phù hợp nhất với từ/cụm từ tiếng Anh.</p></div></div><div id="vocabQuiz"></div></section>
    <section id="mockView" class="view hidden"><div class="section-heading"><div><span class="eyebrow">QUICK MOCK TEST</span><h2>⏱️ Thi thử nhanh</h2><p class="muted">10 câu tổng hợp, có giới hạn thời gian 12 phút.</p></div></div><div id="mockArea"><div class="mock-intro"><div class="mock-emoji">🏁</div><h3>Sẵn sàng thử sức?</h3><p>Bài kiểm tra gồm câu hỏi Listening, Reading và Vocabulary.</p><ul><li>10 câu hỏi ngẫu nhiên</li><li>Thời gian: 12 phút</li><li>Có kết quả và giải thích sau khi nộp</li></ul><button class="primary-btn" id="startMock">Bắt đầu thi thử →</button></div></div></section>
    <footer>TOEIC Spark <span>Made for your learning journey ✨</span></footer>
  </main>
</div>
<script>window.TOEIC_QUESTIONS = <?php echo json_encode($questions, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); ?>;</script>
<script src="assets/app.js"></script>
</body></html>