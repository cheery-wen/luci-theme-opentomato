'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		ui.menu.load().then((tree) => {
			this.render(tree);
			this.initSidebar();
			this.initResponsiveLayout();
		}).catch((err) => {
			console.error('OpenTomato menu loading failed:', err);
		}).then(() => {
			const loading = document.querySelector('.main > .loading');

			if (loading)
				loading.style.display = 'none';
		});
	},

	render(tree) {
		const dispatchpath = L.env.dispatchpath || [];

		this.renderModeMenu(tree);

		if (dispatchpath.length >= 3) {
			let node = tree;
			let url = '';

			for (let i = 0; i < 3 && node; i++) {
				const children = node.children;

				if (!children || !children[dispatchpath[i]]) {
					node = null;
					break;
				}

				node = children[dispatchpath[i]];
				url += (url ? '/' : '') + dispatchpath[i];
			}

			if (node)
				this.renderTabMenu(node, url, dispatchpath, 0);
		}
	},

	renderModeMenu(tree) {
		const container = document.querySelector('#modemenu');
		const mainmenu = document.querySelector('#mainmenu');
		const requestpath = L.env.requestpath || [];
		const children = ui.menu.getChildren(tree);

		if (!container || !mainmenu)
			return;

		children.forEach((child, index) => {
			const isActive = requestpath.length
				? child.name === requestpath[0]
				: index === 0;

			container.appendChild(E('li', {
				'class': isActive ? 'active' : ''
			}, [
				E('a', {
					'href': L.url(child.name),
					'data-name': child.name
				}, [ _(child.title) ])
			]));

			if (isActive)
				this.renderMainMenu(child, child.name, requestpath);
		});

		if (container.children.length > 1)
			container.style.display = '';

		if (mainmenu.children.length > 0)
			mainmenu.style.display = '';
	},

	renderMainMenu(tree, url, requestpath) {
		const container = document.querySelector('#mainmenu');
		const ul = E('ul', { 'class': 'nav' });
		const children = ui.menu.getChildren(tree);

		children.forEach((child) => {
			const childUrl = url + '/' + child.name;
			const submenu = ui.menu.getChildren(child);

			if (submenu.length > 0) {
				const isExpanded = requestpath[1] === child.name;
				const li = E('li', {
					'class': 'slide' + (isExpanded ? ' active' : '')
				});

				const link = E('a', {
					'class': 'menu' + (isExpanded ? ' active' : ''),
					'href': '#',
					'data-title': child.title,
					'data-name': child.name,
					'aria-expanded': isExpanded ? 'true' : 'false'
				}, [ _(child.title) ]);

				const sublist = E('ul', {
					'class': 'slide-menu',
					'style': isExpanded ? 'display:block' : 'display:none'
				});

				submenu.forEach((item) => {
					const itemUrl = childUrl + '/' + item.name;
					const isActive = requestpath[1] === child.name &&
						requestpath[2] === item.name;

					sublist.appendChild(E('li', {
						'class': isActive ? 'active' : ''
					}, [
						E('a', {
							'href': L.url(itemUrl),
							'data-title': item.title,
							'data-name': item.name
						}, [ _(item.title) ])
					]));
				});

				link.addEventListener('click', (ev) => {
					ev.preventDefault();

					const expanded = sublist.style.display !== 'none';

					sublist.style.display = expanded ? 'none' : 'block';
					link.classList.toggle('active', !expanded);
					li.classList.toggle('active', !expanded);
					link.setAttribute('aria-expanded', expanded ? 'false' : 'true');
				});

				li.appendChild(link);
				li.appendChild(sublist);
				ul.appendChild(li);
			}
			else {
				const isActive = requestpath[1] === child.name;

				ul.appendChild(E('li', {
					'class': isActive ? 'active' : ''
				}, [
					E('a', {
						'href': L.url(childUrl),
						'data-title': child.title,
						'data-name': child.name
					}, [ _(child.title) ])
				]));
			}
		});

		container.appendChild(ul);
	},

	renderTabMenu(tree, url, dispatchpath, level) {
		const container = document.querySelector('#tabmenu');

		if (!container)
			return;

		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;
		let activeName = null;

		children.forEach((child) => {
			const isActive =
				dispatchpath[3 + level] === child.name;

			ul.appendChild(E('li', {
				'class': 'tabmenu-item-%s %s'.format(
					child.name,
					isActive ? 'active' : ''
				)
			}, [
				E('a', {
					'href': L.url(url, child.name),
					'data-name': child.name
				}, [ _(child.title) ])
			]));

			if (isActive) {
				activeNode = child;
				activeName = child.name;
			}
		});

		if (ul.children.length === 0)
			return;

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			this.renderTabMenu(
				activeNode,
				url + '/' + activeName,
				dispatchpath,
				level + 1
			);
	},

	initSidebar() {
		const toggle = document.querySelector('.showSide');
		const mask = document.querySelector('.darkMask');
		const mainLeft = document.querySelector('.main-left');
		const mainRight = document.querySelector('.main-right');

		if (!toggle || !mask || !mainLeft || !mainRight)
			return;

		this.sidebarOpen = false;
		this.isMobile = window.innerWidth <= 992;

		this.setSidebarState = (open) => {
			if (!this.isMobile)
				return;

			this.sidebarOpen = open;

			mainLeft.style.width = open ? '15rem' : '0';
			mainLeft.style.visibility = open ? 'visible' : 'hidden';

			mask.style.display = open ? 'block' : 'none';
			mainRight.style.overflowY = open ? 'hidden' : '';
		};

		toggle.addEventListener('click', () => {
			if (!this.isMobile)
				return;

			this.setSidebarState(!this.sidebarOpen);
		});

		mask.addEventListener('click', () => {
			this.setSidebarState(false);
		});

		window.addEventListener('resize', () => {
			const isMobile = window.innerWidth <= 992;

			if (isMobile === this.isMobile)
				return;

			this.isMobile = isMobile;
			this.sidebarOpen = false;

			mask.style.display = 'none';
			mainRight.style.overflowY = '';

			if (isMobile) {
				mainLeft.style.width = '0';
				mainLeft.style.visibility = 'hidden';
			}
			else {
				mainLeft.style.width = '';
				mainLeft.style.visibility = '';
			}
		});

		if (this.isMobile)
			this.setSidebarState(false);
		else {
			mainLeft.style.width = '';
			mainLeft.style.visibility = '';
			mask.style.display = 'none';
		}
	},

	initResponsiveLayout() {
		const root = document.getElementById('maincontent');

		if (!root || this.contentObserver)
			return;

		const processNode = (node) => {
			if (!node || node.nodeType !== Node.ELEMENT_NODE)
				return;

			const elements = [ node, ...node.querySelectorAll('*') ];

			/* Keep the original fieldset legend and its theme title in sync. */
			elements.forEach((element) => {
				if (!element.matches('fieldset > legend'))
					return;

				if (element.nextElementSibling?.classList.contains('panel-title'))
					return;

				const title = document.createElement('span');
				title.className = 'panel-title';
				title.textContent = element.textContent;

				element.after(title);
			});

			/* Wrap dynamic status tables without cloning or replacing them. */
			elements.forEach((element) => {
				if (!element.matches(
					'#status_leases, #status_leases6, #wifi_assoclist_table'
				))
					return;

				if (element.parentElement?.classList.contains('opentomato-table-scroll'))
					return;

				const wrapper = document.createElement('div');
				wrapper.className = 'opentomato-table-scroll';

				element.before(wrapper);
				wrapper.appendChild(element);
			});

			/*
			 * Identify physical port grids by their port icon images.
			 * Do not apply this layout to ordinary logical interface cards.
			 */
			const cards = elements.filter((element) =>
				element.matches('.ifacebox') &&
				element.querySelector('.ifacebox-body img[src*="/icons/port_"]')
			);

			const parents = new Set(cards.map((card) => card.parentElement));

			parents.forEach((parent) => {
				if (!parent)
					return;

				const allCards = Array.from(parent.querySelectorAll('.ifacebox'));

				if (allCards.length === 0)
					return;

				const allArePortCards = allCards.every((card) =>
					card.querySelector('.ifacebox-body img[src*="/icons/port_"]')
				);

				if (allArePortCards)
					parent.classList.add('opentomato-port-grid');
			});
		};

		processNode(root);

		this.contentObserver = new MutationObserver((records) => {
			records.forEach((record) => {
				record.addedNodes.forEach((node) => {
					processNode(node);
				});
			});
		});

		this.contentObserver.observe(root, {
			childList: true,
			subtree: true
		});
	}
});
