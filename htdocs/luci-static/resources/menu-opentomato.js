'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		ui.menu.load().then((tree) => {
			this.render(tree);

			const loading = document.querySelector('.main > .loading');

			if (loading)
				loading.style.display = 'none';
		}).catch((err) => {
			console.error('OpenTomato menu loading failed:', err);
		});
	},

	render(tree) {
		const dispatchpath = L.env.dispatchpath || [];
		const requestpath = L.env.requestpath || [];

		this.renderModeMenu(tree, requestpath);

		if (dispatchpath.length >= 3) {
			let node = tree;
			let url = '';

			for (let i = 0; i < 3 && node; i++) {
				node = node.children[dispatchpath[i]];
				url += (url ? '/' : '') + dispatchpath[i];
			}

			if (node)
				this.renderTabMenu(node, url, dispatchpath, 0);
		}
	},

	renderModeMenu(tree, requestpath) {
		const container = document.querySelector('#modemenu');
		const mainmenu = document.querySelector('#mainmenu');

		if (!container || !mainmenu)
			return;

		const children = ui.menu.getChildren(tree);
		const current = requestpath[0] || 'admin';

		children.forEach((child) => {
			const isActive = child.name === current;

			container.appendChild(E('li', {
				'class': isActive ? 'active' : ''
			}, [
				E('a', {
					'href': L.url(child.name)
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
				const li = E('li', { 'class': 'slide' });

				const link = E('a', {
					'class': 'menu',
					'href': '#',
					'data-title': _(child.title)
				}, [ _(child.title) ]);

				const sublist = E('ul', {
					'class': 'slide-menu'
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
							'data-title': _(item.title)
						}, [ _(item.title) ])
					]));

					if (isActive)
						li.classList.add('active');
				});

				link.addEventListener('click', (ev) => {
					ev.preventDefault();

					const expanded = sublist.classList.contains('active');

					sublist.classList.toggle('active', !expanded);
					link.classList.toggle('active', !expanded);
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
						'data-title': _(child.title)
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
					'href': L.url(url, child.name)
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
	}
});
