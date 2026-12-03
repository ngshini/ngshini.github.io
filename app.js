// Portfolio fresh26 — original JS: hero video rotator, scroll reveals,
// count-up stats, project rendering + filters.
(function () {
  "use strict";

  /* ---------- hero: flowing code lines (each line is a real project) ---------- */
  var K = '<span class="kw">', F = '<span class="fn">', S = '<span class="str">',
      N = '<span class="num">', C = '<span class="com">', P = '<span class="proj">', E = '</span>';
  var lines = [
    K + 'const' + E + ' sinh = ' + K + 'new' + E + ' ' + F + 'Developer' + E + '({ domains: ' + S + '"Web · App · AI · IoT · Game"' + E + ', base: ' + S + '"Quận 12, TP.HCM"' + E + ' });',
    K + 'await' + E + ' ' + F + 'deploy' + E + '(' + P + 'AZC Global' + E + ', { url: ' + S + '"azc1.com"' + E + ', languages: ' + N + '7' + E + ' });',
    P + 'Bắp Bigsize' + E + '.orders.' + F + 'push' + E + '(order); ' + C + '// đang vận hành — người dùng thật' + E,
    'mqtt.' + F + 'on' + E + '(' + S + '"bas/telemetry"' + E + ', (d) =&gt; dashboard.' + F + 'render' + E + '(d)); ' + C + '// BAS — tàu cập cảng' + E,
    K + 'const' + E + ' flow = ' + P + 'KimesFlow' + E + '.' + F + 'createProject' + E + '(' + S + '"Sprint mới"' + E + ');',
    'yolo.' + F + 'detect' + E + '(frame) ' + C + '// Smart Fire → fire:' + E + ' ' + N + '0.97' + E,
    P + 'FaceAttend' + E + '.' + F + 'markPresent' + E + '(student); ' + C + '// OpenCV · LBPH' + E,
    'esp32.' + F + 'publish' + E + '(' + S + '"dpship/heading"' + E + ', gy271.' + F + 'read' + E + '()); ' + C + '// DPSHIP Fusion' + E,
    P + 'Shini Tasks' + E + '.' + F + 'remind' + E + '({ hotkey: ' + S + '"Alt+E"' + E + ', store: ' + S + '"SQLite local"' + E + ' });',
    'git push origin main ' + C + '// 28 repos &amp; vẫn đang tăng' + E,
    'three.' + F + 'render' + E + '(' + P + 'Beast Arena 3D' + E + '); ' + C + '// game đối kháng trên trình duyệt' + E,
    P + 'Neon Runner' + E + '.speed = ' + N + '61' + E + '; ' + C + '// km/h — đừng để quái bắt kịp' + E,
    'ship = ' + P + 'Happy Hunter' + E + '; ship.' + F + 'sail' + E + '(waypoints); ' + C + '// dữ liệu MQTT thật' + E,
    'latex.' + F + 'convert' + E + '(' + S + '"luan-van.docx"' + E + '); ' + C + '// Tool LaTeX' + E,
    P + 'AZC Mart' + E + '.checkout.' + F + 'process' + E + '(cart); ' + C + '// sàn TMĐT của AZC' + E,
    'smartTime.' + F + 'schedule' + E + '(reminders, { offlineFirst: ' + K + 'true' + E + ' }); ' + C + '// app iOS Swift' + E
  ];
  var rowsEl = document.getElementById("codeRows");
  if (rowsEl) {
    var rowsHtml = "";
    for (var r = 0; r < 16; r++) {
      var chunk = "";
      for (var k = 0; k < 4; k++) chunk += lines[(r * 4 + k) % lines.length] + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';
      rowsHtml += '<div class="code-row" style="animation-duration:' + (30 + (r % 6) * 8 + (r * 3) % 7) + 's">' + chunk + chunk + "</div>";
    }
    rowsEl.innerHTML = rowsHtml;
  }

  /* ---------- header ---------- */
  var head = document.getElementById("head");
  window.addEventListener("scroll", function () {
    head.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".rv, .rv-grow").forEach(function (el) { io.observe(el); });

  /* ---------- count-up ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var ioCount = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); ioCount.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach(function (el) { ioCount.observe(el); });

  /* ---------- projects ---------- */
  var IMG = "./assets/img/";
  var projects = [
    { c: "thực tế", img: "azc-global.png", t: "AZC Global", d: "Hệ sinh thái web doanh nghiệp và cộng đồng của AZC với 7 ngôn ngữ — mình tham gia phát triển cùng đội ngũ.", tag: "React · TypeScript · Làm cùng đội AZC", links: [["Mở web", "https://azc1.com", 1]] },
    { c: "thực tế", img: "azc-mart.jpg", t: "AZC Mart", d: "Sàn thương mại điện tử của AZC — phát triển và cải tiến cùng đội ngũ, có trang quản trị riêng.", tag: "Next.js · Thương mại điện tử", links: [["Mở web", "https://azcmart.com", 1]] },
    { c: "thực tế", img: "bap-bigsize.png", t: "Bắp Bigsize", d: "Website bán hàng mình tự xây trọn gói — danh mục, biến thể màu/size, giỏ hàng, đặt hàng, quản trị — đang vận hành với người dùng thật.", tag: "Next.js · Prisma · Supabase", links: [["Mở web", "https://web-bapbigsize.vercel.app", 1], ["GitHub", "https://github.com/ngshini/web_bapbigsize", 0]] },
    { c: "iot", img: "bas-dashboard.png", t: "BAS — Hỗ Trợ Tàu Cập Cảng", d: "Dự án mình tâm đắc nhất: trung tâm điều độ cảng — tổng quan lịch tàu, phân bổ bến, bản đồ vị trí tàu trực tuyến, cộng dữ liệu cảm biến ESP32 qua NB-IoT/MQTT phục vụ giám sát cập bến.", tag: "React · Node.js · ESP32 · MQTT", links: [["GitHub", "https://github.com/ngshini/NB-Iot-for-BAS", 1]] },
    { c: "iot", img: "happy-hunter-new.png", t: "Tàu Happy Hunter", d: "Trang giám sát hành trình tàu 3D: la bàn, đồng hồ tốc độ, minimap, thẻ cân bằng tàu và điều khiển động cơ — chạy theo dữ liệu thật từ ESP32 qua MQTT.", tag: "Three.js · ESP32 · MQTT", links: [["Chơi thử", "https://ngshini.github.io/tau-happy-hunter-blue/", 1], ["GitHub", "https://github.com/ngshini/tau-happy-hunter-blue", 0]] },
    { c: "web", img: "kimesflow-ui.png", t: "KimesFlow", d: "Ứng dụng SaaS quản lý dự án và công việc: đăng nhập, cơ sở dữ liệu và lưu trữ trên Supabase, sẵn sàng realtime.", tag: "Next.js · TypeScript · Supabase", links: [["Mở web", "https://kimes-flow.vercel.app", 1], ["GitHub", "https://github.com/ngshini/KimesFlow", 0]] },
    { c: "app", img: "shini-tasks-ui.png", t: "Shini Tasks", d: "App desktop quản lý việc cá nhân mình tự viết: bảng Kanban tùy biến, lịch tuần, việc lặp, nhắc việc, bắt việc nhanh bằng Alt+E — dữ liệu local, không cần tài khoản.", tag: "Python · SQLite · Windows & Linux", links: [["GitHub", "https://github.com/ngshini/shini-tasks", 1]] },
    { c: "ai", img: "fire-ui.png", t: "Smart Fire Monitoring", d: "Phát hiện cháy và khói theo thời gian thực bằng YOLOv8 — hỗ trợ camera máy tính, camera điện thoại IP, ảnh và video.", tag: "Python · YOLOv8 · React · Flask", links: [["GitHub", "https://github.com/ngshini/fire_detection_project", 1]] },
    { c: "ai", img: "faceattend-ui.png", t: "FaceAttend", d: "Điểm danh sinh viên bằng nhận diện khuôn mặt — Haar Cascade, CLAHE, LBPH và ORB, lưu trữ bằng MySQL.", tag: "Python · OpenCV · MySQL", links: [["GitHub", "https://github.com/ngshini/FaceAttend", 1]] },
    { c: "web", img: "shini-mau.jpg", t: "Shini Web — Catalog Mẫu", d: "Bộ sưu tập 10 website mẫu của Shini Web cho khách chọn nhanh: tiệc, cưới, cafe, portfolio, sự kiện...", tag: "HTML · CSS · JavaScript", links: [["Xem catalog", "https://ngshini.github.io/shini-web-mau/", 1], ["GitHub", "https://github.com/ngshini/shini-web-mau", 0]] },
    { c: "web", img: "qlda-ui.png", t: "QLDA Bán Hàng", d: "Website quản lý bán hàng bằng PHP — quản lý sản phẩm, đơn hàng và khách hàng, làm để hỗ trợ người thân kinh doanh.", tag: "PHP · MySQL", links: [["GitHub", "https://github.com/ngshini/QLDA_BanHang", 1]] },
    { c: "iot", img: "dpship.svg", t: "DPSHIP Fusion", d: "Firmware cho một board ESP32 đọc đồng thời la bàn GY-271 và RPLIDAR A1M8 — hướng mũi tàu và định vị x/y cho mô hình tàu giữ vị trí (Dynamic Positioning).", tag: "C++ · ESP32 · MQTT", links: [["GitHub", "https://github.com/ngshini/DPSHIP-FUSION", 1]] },
    { c: "app", img: "smarttime.png", t: "SmartTime", d: "App iOS quản lý thời gian cá nhân offline-first: lịch, nhiệm vụ, lời nhắc, báo thức và gợi ý lịch từ nội dung nhập vào.", tag: "Swift · SwiftUI · SwiftData", links: [["GitHub", "https://github.com/ngshini/SmartTime", 1]] },
    { c: "app", img: "tool-latex-ui.png", t: "Tool LaTeX", d: "Công cụ chuyển tài liệu Word (.docx) sang LaTeX — có cả giao diện dòng lệnh và giao diện đồ họa, phục vụ viết luận văn, báo cáo.", tag: "Python · LaTeX", links: [["GitHub", "https://github.com/ngshini/tool-latex", 1]] },
    { c: "game", img: "beast-arena-ui.png", t: "Beast Arena 3D", d: "Game đối kháng 3D chạy ngay trên trình duyệt: 7 võ sĩ, biến hình Thanh Thú, leo tháp 3 đối thủ để thành nhà vô địch.", tag: "Three.js · JavaScript", links: [["Chơi thử", "https://ngshini.github.io/beast-arena-3d/", 1], ["GitHub", "https://github.com/ngshini/beast-arena-3d", 0]] },
    { c: "game", img: "neon-runner-ui.png", t: "Neon Runner 3D", d: "Game endless runner 3D: đổi làn, nhảy né xe và chướng ngại, quái đuổi phía sau, tăng màn luân phiên ngày/đêm.", tag: "Three.js · JavaScript", links: [["Chơi thử", "https://ngshini.github.io/neon-runner-3d/", 1], ["GitHub", "https://github.com/ngshini/neon-runner-3d", 0]] }
  ];

  var wrap = document.getElementById("cards");
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  wrap.innerHTML = projects.map(function (p, i) {
    var links = p.links.map(function (l) {
      return '<a class="card-btn' + (l[2] ? " primary" : "") + '" href="' + l[1] + '" target="_blank" rel="noreferrer">' + l[0] + "</a>";
    }).join("");
    return '<article class="card" data-cat="' + p.c + '">' +
      '<span class="idx">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<figure><img src="' + IMG + p.img + '" alt="' + esc(p.t) + '" loading="lazy"></figure>' +
      '<div class="card-body"><h3>' + esc(p.t) + "</h3><p>" + esc(p.d) + "</p>" +
      '<div class="card-tags">' + esc(p.tag) + '</div><div class="card-links">' + links + "</div></div></article>";
  }).join("");

  /* ---------- filters ---------- */
  var chips = document.querySelectorAll("#filterRow .chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-on"); });
      chip.classList.add("is-on");
      var f = chip.getAttribute("data-f");
      document.querySelectorAll(".card").forEach(function (card) {
        card.classList.toggle("hide", f !== "all" && card.getAttribute("data-cat") !== f);
      });
    });
  });
})();
