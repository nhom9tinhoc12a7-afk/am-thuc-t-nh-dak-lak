/* ============================================================
   ẨM THỰC ĐẮK LẮK — JAVASCRIPT THUẦN (Pure Vanilla JS)
   Không sử dụng framework, API key hay thư viện bên ngoài.
   Hoạt động trực tiếp khi mở index.html và trên GitHub Pages.
   ============================================================ */

(function () {
  'use strict';

  // Đánh dấu JS đã sẵn sàng để kích hoạt hiệu ứng cuộn an toàn
  document.documentElement.classList.add('js-ready');

  // Dữ liệu chi tiết 5 quán ăn (tổng hợp từ nguồn công khai để tham khảo)
  var RESTAURANTS = {
    'bun-do': {
      kicker: '01 · Món nước đường phố · Buôn Ma Thuột',
      name: 'Bún đỏ Cô Thúy',
      image: './assets/images/bun-do.jpg',
      alt: 'Tô bún đỏ Buôn Ma Thuột nóng hổi tại quán Cô Thúy',
      description:
        'Bún đỏ Cô Thúy là một trong những hàng bún đỏ có thâm niên lâu đời tại khu vực ngã tư Phan Đình Giót – Lê Hồng Phong, thường được người dân địa phương gọi là “phố bún đỏ”. Điểm nhấn của món ăn là sợi bún to, dai nhẹ được nhuộm màu đỏ cam tự nhiên từ hạt điều, chan nước dùng ninh xương thanh ngọt cùng riêu cua đồng béo ngậy, trứng cút, chả và rau cải thái sợi.',
      address: 'Số 01 Phan Đình Giót (góc ngã tư Phan Đình Giót – Lê Hồng Phong), TP. Buôn Ma Thuột, Đắk Lắk',
      dishes: 'Bún đỏ truyền thống, riêu cua đồng, trứng cút, chả viên, giò/sườn ăn kèm rau cải xanh',
      price: 'Khoảng 20.000đ – 40.000đ / tô (tùy tô thường hay đặc biệt)',
      hours: 'Khoảng 17:00 – 00:00 (giờ tham khảo, có thể thay đổi theo ngày)',
      contact: 'Chưa xác minh số điện thoại công khai — bạn có thể tìm trực tiếp trên Google Maps',
      tip: 'Nên thưởng thức khi trời chiều tối se lạnh để cảm nhận trọn vẹn vị nóng hổi, thêm một chút mắm ruốc/sa tế ớt và chanh tươi cho dậy hương vị.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Bun+do+Co+Thuy+01+Phan+Dinh+Giot+Buon+Ma+Thuot+Dak+Lak'
    },
    'com-nieu': {
      kicker: '02 · Cơm niêu & Cơm lam · Buôn Ma Thuột',
      name: 'Cơm Niêu Phố Cổ',
      image: './assets/images/com-nieu.jpg',
      alt: 'Mâm cơm niêu và cơm lam truyền thống tại Cơm Niêu Phố Cổ',
      description:
        'Cơm Niêu Phố Cổ gây ấn tượng với không gian mộc mạc mang hơi hướng hoài cổ cùng bàn ghế mây tre gần gũi. Thực đơn tại đây kết hợp hài hòa giữa mâm cơm niêu đất truyền thống (hạt cơm dẻo, lớp cháy vàng giòn) với cơm lam và các món đặc sản đậm chất Tây Nguyên.',
      address: 'Số 173 Hai Bà Trưng, TP. Buôn Ma Thuột, Đắk Lắk',
      dishes: 'Cơm niêu cháy giòn, gà nướng cơm lam, cá lóc kho tộ, gỏi cà đắng cá khô, lá bép xào tỏi',
      price: 'Cơm niêu khoảng 40.000đ/niêu; món ăn kèm khoảng 70.000đ – 200.000đ/món (tham khảo)',
      hours: 'Vui lòng kiểm tra giờ phục vụ thực tế trước khi ghé quán',
      contact: 'Tra cứu thông tin liên hệ cập nhật trên Google Maps hoặc trang chính thức của quán',
      tip: 'Thích hợp cho bữa trưa hoặc tối cùng gia đình và nhóm bạn. Bạn nên gọi kết hợp một phần cơm lam và món gỏi cà đắng để trải nghiệm vị đặc trưng địa phương.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Com+Nieu+Pho+Co+173+Hai+Ba+Trung+Buon+Ma+Thuot+Dak+Lak'
    },
    'ga-nuong': {
      kicker: '03 · Đặc sản nhà sàn · Huyện Buôn Đôn',
      name: 'Khu du lịch sinh thái Bản Đôn (Thanh Hà)',
      image: './assets/images/ga-nuong.jpg',
      alt: 'Gà nướng Bản Đôn vàng ươm ăn kèm cơm lam tại nhà sàn Tây Nguyên',
      description:
        'Nếu có dịp tham quan huyện Buôn Đôn, thưởng thức gà nướng và cơm lam trong không gian nhà sàn mộc mạc tại Khu du lịch sinh thái Bản Đôn (Thanh Hà) là trải nghiệm khó quên. Gà tơ thả vườn thịt săn chắc được nướng đều trên than hồng, kết hợp vị dẻo thơm của gạo nếp trong ống nứa và muối ớt sả xanh giã tay.',
      address: 'Buôn N’dréch, xã Ea Huar, huyện Buôn Đôn, tỉnh Đắk Lắk',
      dishes: 'Gà nướng Bản Đôn thả vườn, cơm lam ống nứa, gỏi hoa chuối rừng, cá sông suối',
      price: 'Mức giá tham khảo chung tại Bản Đôn: gà nướng 200.000đ – 300.000đ/con; cơm lam 10.000đ – 15.000đ/ống',
      hours: 'Phục vụ ban ngày theo khung giờ hoạt động của khu du lịch (nên xác nhận trước)',
      contact: 'Kiểm tra lịch mở cửa và đặt món trước khi đi đoàn đông qua Google Maps',
      tip: 'Gà nướng thường cần thời gian chế biến trên bếp than. Khi đi theo nhóm, bạn nên gọi món trước khi dạo tham quan cầu treo để thưởng thức món nóng đúng giờ.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Khu+du+lich+sinh+thai+Ban+Don+Thanh+Ha+Ea+Huar+Buon+Don+Dak+Lak'
    },
    'bo-nhung-me': {
      kicker: '04 · Món chảo nóng · Buôn Ma Thuột',
      name: 'Cà Te Quán (Bò nhúng me)',
      image: './assets/images/bo-nhung-me.jpg',
      alt: 'Chảo bò nhúng me nóng hổi kèm rau rừng tại Cà Te Quán',
      description:
        'Cà Te Quán là địa chỉ bò nhúng me quen thuộc của nhiều thế hệ người dân Buôn Ma Thuột và du khách. Nước sốt me sánh sệt có vị chua thanh tự nhiên, béo thơm bơ tỏi cùng hành tây phi vàng. Thịt bò thái lát mềm ngọt được nhúng trực tiếp vào chảo gang nóng, chấm bánh mì giòn và ăn kèm rau rừng tươi.',
      address: 'Số 57 Nguyễn Khuyến, Phường Tân Lợi, TP. Buôn Ma Thuột, Đắk Lắk (trước đây ở 140 Lê Thánh Tông)',
      dishes: 'Bò nhúng me sốt bơ tỏi ăn kèm rau rừng Tây Nguyên và bánh mì nóng giòn',
      price: 'Khoảng 50.000đ – 250.000đ/món; phần chảo 2–3 người khoảng 120.000đ – 150.000đ (tham khảo)',
      hours: 'Chiều – tối (nên xác nhận giờ mở cửa thực tế trước khi đến)',
      contact: 'Số điện thoại tham khảo: 0899 374 360',
      tip: 'Lưu ý quán đã chuyển từ địa chỉ cũ ở đường Lê Thánh Tông sang cơ sở mới rộng rãi hơn tại số 57 Nguyễn Khuyến.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Ca+Te+Quan+57+Nguyen+Khuyen+Buon+Ma+Thuot+Dak+Lak'
    },
    'lau-ca-lang': {
      kicker: '05 · Đặc sản sông nước · Hòa Phú',
      name: 'Lẩu Cá Lăng Sông Sêrêpốk – Mỹ Lan',
      image: './assets/images/lau-ca-lang.jpg',
      alt: 'Nồi lẩu cá lăng sông Sêrêpốk nấu măng chua tại quán Mỹ Lan',
      description:
        'Cá lăng đánh bắt từ dòng sông Sêrêpốk nổi tiếng nhờ thớ thịt trắng chắc, ít xương dăm và độ béo ngọt tự nhiên. Tại quán Mỹ Lan (khu vực xã Hòa Phú), cá được chế biến khi còn tươi nên giữ được vị ngọt thanh khi nấu cùng nước lẩu măng chua, cà chua, dứa và rau thì là thơm ngát.',
      address: 'Số 112 Quốc lộ 14, xã Hòa Phú, TP. Buôn Ma Thuột, Đắk Lắk',
      dishes: 'Lẩu cá lăng sông Sêrêpốk nấu măng chua, bún tươi và rau rừng nhúng lẩu',
      price: 'Khoảng 200.000đ – 300.000đ / người (thường tính theo cân nặng cá tùy thời điểm)',
      hours: 'Phục vụ trưa – tối (giờ mở cửa có thể thay đổi theo ngày)',
      contact: 'Nên hỏi giá cá theo kg trước khi gọi món khi đi nhóm đông người',
      tip: 'Đi nhóm từ 3–5 người sẽ rất phù hợp để gọi trọn một nồi lẩu từ 500g – 1kg cá lăng tươi kèm bún và đĩa rau sống đầy đặn.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Lau+ca+lang+song+Serepok+My+Lan+112+QL14+Hoa+Phu+Buon+Ma+Thuot'
    }
  };

  // ============================================================
  // 1. Bảo vệ hình ảnh: tự động thay thế nếu ảnh không tải được
  // ============================================================
  function attachImageFallback(img) {
    if (!img) return;
    img.addEventListener('error', function () {
      if (img.dataset.fallbackApplied === 'true') return;
      img.dataset.fallbackApplied = 'true';

      var fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      var title = img.getAttribute('data-fallback-title') || img.getAttribute('alt') || 'Ẩm thực Đắk Lắk';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', title);
      fallback.innerHTML =
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 2C8 6 5 10 5 14a7 7 0 0 0 14 0c0-4-3-8-7-12z"></path>' +
        '<path d="M12 9v8"></path>' +
        '</svg>' +
        '<span class="img-fallback-title"></span>';
      fallback.querySelector('.img-fallback-title').textContent = title;

      if (img.parentNode) {
        img.parentNode.replaceChild(fallback, img);
      }
    });
  }

  document.querySelectorAll('img').forEach(attachImageFallback);

  // ============================================================
  // 2. Năm bản quyền tự động
  // ============================================================
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ============================================================
  // 3. Header cố định, active nav & nút quay lại đầu trang
  // ============================================================
  var header = document.getElementById('site-header');
  var backToTopBtn = document.getElementById('back-to-top');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-link'));
  var trackedSections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateScrollState() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('scrolled', y > 24);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = y < 420;
    }

    // Highlight mục menu tương ứng với vị trí cuộn
    var currentId = '';
    var offset = (header ? header.offsetHeight : 72) + 80;
    trackedSections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset * 0.4) {
        currentId = '#' + sec.id;
      }
    });

    if (currentId) {
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === currentId);
      });
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 4. Menu responsive trên điện thoại
  // ============================================================
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Đóng menu mobile khi mở rộng màn hình về desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 820) {
      closeMobileMenu();
    }
  });

  // ============================================================
  // 5. Hiệu ứng xuất hiện nhẹ khi cuộn đến nội dung (Reveal)
  // ============================================================
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // ============================================================
  // 6. Lọc quán ăn theo nhóm món (Top 5)
  // ============================================================
  var filterBtns = document.querySelectorAll('.filter-btn');
  var restaurantCards = document.querySelectorAll('.restaurant-card');
  var emptyFilterMsg = document.getElementById('empty-filter-msg');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      var visibleCount = 0;
      restaurantCards.forEach(function (card) {
        var matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !matches;
        if (matches) {
          visibleCount++;
          card.classList.add('is-visible');
        }
      });

      if (emptyFilterMsg) {
        emptyFilterMsg.hidden = visibleCount > 0;
      }
    });
  });

  // ============================================================
  // 7. Hộp thoại xem chi tiết quán ăn
  // ============================================================
  var detailModal = document.getElementById('detail-modal');
  var modalContent = document.getElementById('modal-content');
  var modalCloseBtn = document.getElementById('modal-close');
  var lastFocusedEl = null;

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function openDetailModal(id) {
    var item = RESTAURANTS[id];
    if (!item || !detailModal || !modalContent) return;

    lastFocusedEl = document.activeElement;

    modalContent.innerHTML =
      '<div class="modal-hero">' +
      '  <img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.alt) + '" data-fallback-title="' + escapeHtml(item.name) + '" />' +
      '</div>' +
      '<div class="modal-body">' +
      '  <p class="modal-kicker">' + escapeHtml(item.kicker) + '</p>' +
      '  <h2 id="modal-title" class="modal-title">' + escapeHtml(item.name) + '</h2>' +
      '  <p class="modal-desc">' + escapeHtml(item.description) + '</p>' +
      '  <dl class="modal-dl">' +
      '    <div><dt>Địa chỉ</dt><dd>' + escapeHtml(item.address) + '</dd></div>' +
      '    <div><dt>Món nổi bật</dt><dd>' + escapeHtml(item.dishes) + '</dd></div>' +
      '    <div><dt>Giá tham khảo</dt><dd class="tabular-nums">' + escapeHtml(item.price) + '</dd></div>' +
      '    <div><dt>Giờ mở cửa</dt><dd>' + escapeHtml(item.hours) + '</dd></div>' +
      '    <div><dt>Liên hệ</dt><dd>' + escapeHtml(item.contact) + '</dd></div>' +
      '  </dl>' +
      '  <p class="modal-tip"><strong>Gợi ý trải nghiệm:</strong> ' + escapeHtml(item.tip) + '</p>' +
      '  <p class="modal-disclaimer">Thông tin trên được tổng hợp từ nguồn công khai nhằm mục đích tham khảo, không phải dữ liệu chính thức của quán và có thể thay đổi theo thời điểm.</p>' +
      '  <div class="modal-actions">' +
      '    <a href="' + escapeHtml(item.mapUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
      '      <span>Chỉ đường trên Google Maps</span>' +
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
      '        <polyline points="15 3 21 3 21 9"></polyline>' +
      '        <line x1="10" y1="14" x2="21" y2="3"></line>' +
      '      </svg>' +
      '    </a>' +
      '    <button type="button" class="btn btn-outline" id="modal-dismiss-btn">Đóng lại</button>' +
      '  </div>' +
      '</div>';

    var heroImg = modalContent.querySelector('img');
    attachImageFallback(heroImg);

    var dismissBtn = document.getElementById('modal-dismiss-btn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', closeDetailModal);
    }

    detailModal.hidden = false;
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDetailModal() {
    if (!detailModal || detailModal.hidden) return;
    detailModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.btn-detail').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDetailModal(btn.getAttribute('data-id'));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeDetailModal);
  }

  if (detailModal) {
    detailModal.addEventListener('click', function (e) {
      if (e.target === detailModal) {
        closeDetailModal();
      }
    });
  }

  // ============================================================
  // 8. Lightbox thư viện hình ảnh
  // ============================================================
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxText = document.getElementById('lightbox-text');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var currentGalleryIndex = 0;

  function renderLightbox(index) {
    if (!galleryItems.length || !lightboxImg || !lightboxText || !lightboxCounter) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    var item = galleryItems[currentGalleryIndex];
    var src = item.getAttribute('data-src') || '';
    var caption = item.getAttribute('data-caption') || '';

    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxText.textContent = caption;
    lightboxCounter.textContent = currentGalleryIndex + 1 + ' / ' + galleryItems.length;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () {
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      renderLightbox(currentGalleryIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      renderLightbox(currentGalleryIndex + 1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Điều khiển bàn phím toàn cục (ESC, mũi tên trái/phải)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeLightbox();
      closeMobileMenu();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') renderLightbox(currentGalleryIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(currentGalleryIndex + 1);
    }
  });

  // ============================================================
  // 9. Thông báo thân thiện khi nhấn icon mạng xã hội mẫu
  // ============================================================
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 3200);
  }

  document.querySelectorAll('.social-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var name = link.getAttribute('data-social') || 'mạng xã hội';
      showToast('Kênh ' + name + ' của Nhóm 9 chưa gắn đường dẫn công khai. Bạn có thể cập nhật URL trực tiếp trong index.html.');
    });
  });
})();
