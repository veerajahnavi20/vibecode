(function() {
	const navToggle = document.querySelector('.nav-toggle');
	const primaryNav = document.getElementById('primary-nav');
	const shopToggle = document.querySelector('.has-mega > .nav-link');
	const mega = document.getElementById('mega-shop');

	function toggleMobileNav() {
		const isOpen = primaryNav.classList.toggle('open');
		navToggle.setAttribute('aria-expanded', String(isOpen));
		if (isOpen) {
			primaryNav.querySelector('a, button')?.focus();
		} else {
			navToggle.focus();
		}
	}

	function toggleMega(event) {
		const expanded = shopToggle.getAttribute('aria-expanded') === 'true';
		shopToggle.setAttribute('aria-expanded', String(!expanded));
		if (!expanded) {
			mega.querySelector('a')?.focus();
		}
	}

	if (navToggle) {
		navToggle.addEventListener('click', toggleMobileNav);
	}

	if (shopToggle) {
		shopToggle.addEventListener('click', toggleMega);
		shopToggle.addEventListener('keydown', function(e) {
			if (e.key === 'Escape') {
				shopToggle.setAttribute('aria-expanded', 'false');
				shopToggle.focus();
			}
		});
		document.addEventListener('click', function(e) {
			if (!e.target.closest('.has-mega')) {
				shopToggle.setAttribute('aria-expanded', 'false');
			}
		});
	}
})();