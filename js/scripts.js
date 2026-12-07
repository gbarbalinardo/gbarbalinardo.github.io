(function($) {
	'use strict';

	/*------------------
		Navigation
	--------------------*/
	$('.menu-list').onePageNav();

	function closeMenu() {
		$('.mainmenu').removeClass('active');
		$('.nav-switch').removeClass('active').attr('aria-expanded', 'false');
	}

	$('.nav-switch').on('click', function(event) {
		var isOpen = $('.mainmenu').toggleClass('active').hasClass('active');
		$(this).toggleClass('active', isOpen).attr('aria-expanded', isOpen ? 'true' : 'false');
		event.preventDefault();
	}).on('keydown', function(event) {
		if (event.key === 'Enter' || event.key === ' ') {
			$(this).trigger('click');
			event.preventDefault();
		}
	});

	$('.mainmenu a').on('click', function() {
		closeMenu();
	});

	$(document).on('keydown', function(e) {
		if (e.key === 'Escape') {
			closeMenu();
		}
	});

	$(document).on('click', function(e) {
		if ($('.mainmenu').hasClass('active') &&
			!$(e.target).closest('.mainmenu, .nav-switch').length) {
			closeMenu();
		}
	});

	/*------------------
		MAGNIFIC POPUP
	--------------------*/
	$('.portfolio-modal-trigger, .work-zoom').magnificPopup({
		type: 'inline',
		removalDelay: 350,
		mainClass: 'mfp-fade'
	});

	/*------------------
		ARCHIVE FILTERS
	--------------------*/
	var $filterBar = $('#archive-filters');
	var $cards = $('#blog-grid .blog-card-col');
	var $count = $('#archive-count');

	if ($filterBar.length && $cards.length) {
		function matchesFilter($c, key) {
			if (key === 'all') return true;
			if (key === 'selected') return $c.attr('data-featured') === 'true';
			if (key === 'materials') return $c.attr('data-domain') === 'materials';
			return $c.attr('data-category') === key;
		}

		var categories = [
			{ key: 'all', label: 'All' },
			{ key: 'selected', label: 'Selected' },
			{ key: 'materials', label: 'Materials & Physics' },
			{ key: 'talk', label: 'Talks & Podcasts' },
			{ key: 'patent', label: 'Patents' },
			{ key: 'blog', label: 'Blog & Code' }
		];

		$filterBar.empty();
		$.each(categories, function(_, cat) {
			var n = 0;
			$cards.each(function() {
				if (matchesFilter($(this), cat.key)) n++;
			});
			var $btn = $('<button type="button" class="archive-filter-btn"></button>')
				.attr('data-filter', cat.key)
				.attr('aria-pressed', cat.key === 'all' ? 'true' : 'false')
				.text(cat.label + ' (' + n + ')');
			if (cat.key === 'all') {
				$btn.addClass('active');
			}
			$filterBar.append($btn);
		});

		var currentFilter = 'all';
		var $searchInput = $('#archive-search');
		var $emptyState = $('#archive-empty');

		function applyArchiveFilters() {
			var q = ($searchInput.val() || '').trim().toLowerCase();
			var shown = 0;
			$cards.each(function() {
				var $c = $(this);
				var catMatch = matchesFilter($c, currentFilter);
				var textMatch = !q || $c.text().toLowerCase().indexOf(q) !== -1;
				var match = catMatch && textMatch;
				$c.toggleClass('is-hidden', !match);
				if (match) {
					shown++;
					$c.find('.single-blog-item').css({ visibility: 'visible', opacity: 1 });
				}
			});
			if ($count.length) {
				$count.text(shown + (shown === 1 ? ' item' : ' items'));
			}
			if ($emptyState.length) {
				$emptyState.toggleClass('show', shown === 0);
			}
		}

		$filterBar.on('click', '.archive-filter-btn', function() {
			currentFilter = $(this).attr('data-filter');
			$filterBar.find('.archive-filter-btn')
				.removeClass('active')
				.attr('aria-pressed', 'false');
			$(this).addClass('active').attr('aria-pressed', 'true');
			applyArchiveFilters();
		});

		if ($searchInput.length) {
			$searchInput.on('input', applyArchiveFilters);
		}
	}

	/*------------------
		WOW JS
	--------------------*/
	if (typeof WOW === 'function') {
		new WOW().init();
	}

})(jQuery);
