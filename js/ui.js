function navigationUI(signal,section){
(() => {
  const toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;

  const nav = document.getElementById(toggle.getAttribute('aria-controls'));
  const label = toggle.querySelector('[data-nav-label]');
  const header = toggle.closest('.site-header');
  if (!nav || !label || !header) throw new Error('The mobile navigation is missing required elements.');
  header.classList.add('nav-ready');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close menu' : 'Menu';
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    if (window.matchMedia('(max-width: 900px)').matches) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  },{signal});

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 900px)').matches) setOpen(false);
  },{signal});
})();

}
function adminUI(signal,section){
(() => {
  const tabs = [...document.querySelectorAll('[data-admin-tab]')];
  if (tabs.length) {
    const showSection = () => {
      const requested = section;
      const projectId = requested.match(/^projects\/(\d+)$/)?.[1];
      const detail = projectId && document.querySelector('[data-project-detail="' + projectId + '"]');
      const workerId = requested.match(/^workers\/(\d+)$/)?.[1];
      const workerDetail = workerId && document.querySelector('[data-worker-detail="' + workerId + '"]');
      const organization = document.getElementById('organization-overview');
      if (organization) organization.hidden = Boolean(workerDetail);
      document.querySelectorAll('[data-worker-detail]').forEach(panel => { panel.hidden = panel !== workerDetail; });
      const active = workerId ? 'workers' : projectId ? 'projects' : tabs.some(tab => tab.dataset.adminTab === requested) ? requested : 'dashboard';
      const projectList = document.getElementById('project-list-view');
      if (projectList) projectList.hidden = Boolean(detail);
      document.querySelectorAll('[data-project-detail]').forEach(panel => { panel.hidden = panel !== detail; });
      tabs.forEach(tab => {
        const selected = tab.dataset.adminTab === active;
        document.getElementById(tab.dataset.adminTab).hidden = !selected;
        if (selected) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
      });
      window.scrollTo(0, 0);
    };
    
    showSection();
  }
  const projectSearch = document.getElementById('project-search');
  const projectIsland = document.getElementById('project-island-filter');
  if (projectSearch && projectIsland) {
    const filterProjects = () => {
      const query = projectSearch.value.trim().toLowerCase();
      let count = 0;
      document.querySelectorAll('[data-project-row]').forEach(row => {
        const matches = (!query || (row.dataset.projectTitle + ' #' + row.dataset.projectId).toLowerCase().includes(query)) &&
          (!projectIsland.value || row.dataset.projectIsland === projectIsland.value);
        row.hidden = !matches;
        if (matches) count++;
      });
      document.getElementById('project-result-count').textContent = count + (count === 1 ? ' project' : ' projects');
      document.getElementById('project-empty').hidden = count !== 0;
    };
    projectSearch.addEventListener('input', filterProjects);
    projectIsland.addEventListener('change', filterProjects);
    document.getElementById('project-clear-filters').addEventListener('click', () => {
      projectSearch.value = '';
      projectIsland.value = '';
      filterProjects();
    });
  }
  const requestRows = [...document.querySelectorAll('[data-request-row]')];
  const requestDetails = [...document.querySelectorAll('[data-request-detail]')];
  const requestPlaceholder = document.getElementById('request-placeholder');
  function selectRequest(id) {
    requestDetails.forEach(panel => { panel.hidden = panel.dataset.requestDetail !== id; });
    requestRows.forEach(row => {
      const selected = row.dataset.requestRow === id;
      row.classList.toggle('is-selected', selected);
      row.querySelector('button').setAttribute('aria-pressed', String(selected));
    });
    if (requestPlaceholder) requestPlaceholder.hidden = Boolean(id);
  }
  document.querySelectorAll('[data-request-open]').forEach(button => button.addEventListener('click', () => {
    selectRequest(button.dataset.requestOpen);
    if (window.matchMedia('(max-width: 1000px)').matches) document.querySelector('[data-request-detail="' + button.dataset.requestOpen + '"]').scrollIntoView({block:'nearest'});
  }));
  document.querySelectorAll('[data-request-close]').forEach(button => button.addEventListener('click', () => {
    const id = button.closest('[data-request-detail]').dataset.requestDetail;
    selectRequest(null);
    document.querySelector('[data-request-open="' + id + '"]')?.focus();
  }));
  const requestSearch = document.getElementById('request-search');
  if (requestSearch) {
    const type = document.getElementById('request-type'), pillar = document.getElementById('request-pillar');
    const filter = () => {
      let count = 0;
      requestRows.forEach(row => {
        row.hidden = !row.dataset.search.toLowerCase().includes(requestSearch.value.trim().toLowerCase()) || Boolean(type.value && row.dataset.type !== type.value) || Boolean(pillar.value && row.dataset.pillar !== pillar.value);
        if (!row.hidden) count++;
        else if (row.classList.contains('is-selected')) selectRequest(null);
      });
      document.getElementById('request-count').textContent = count + ' of ' + requestRows.length + ' loaded inquiries';
      document.getElementById('request-no-match').hidden = count > 0;
    };
    requestSearch.addEventListener('input',filter); type.addEventListener('change',filter); pillar.addEventListener('change',filter);
    filter();
  }
  const exportButton = document.getElementById('request-export');
  if (exportButton) exportButton.addEventListener('click', () => {
    const cell = value => {
      let s = String(value || '');
      if (/^[=+@\-\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g,'""') + '"';
    };
    const data = [['Organization','Type','Status','Received'], ...requestRows.filter(row => !row.hidden).map(row => [...row.cells].map(c => c.querySelector('button')?.textContent.trim() || c.textContent.trim()))];
    const preview = document.createElement("dialog"); preview.className="admin-worker-dialog"; const csv=document.createElement("pre"); csv.style.overflow="auto"; csv.textContent=data.map(row=>row.map(cell).join(",")).join("\n"); const close=document.createElement("button"); close.className="button button-blue"; close.textContent="Close CSV preview"; close.onclick=()=>preview.close(); preview.onclose=()=>preview.remove(); preview.append(csv,close);document.body.append(preview);preview.showModal();
  });
  [['supporter','supporter-type'],['consent','consent-filter']].forEach(([prefix,filterId]) => {
    const search = document.getElementById(prefix+'-search'), select = document.getElementById(filterId);
    if (!search || !select) return;
    const filter = () => document.querySelectorAll('[data-'+prefix+'-row]').forEach(row => {
      row.hidden = !row.dataset.search.toLowerCase().includes(search.value.trim().toLowerCase()) || Boolean(select.value && row.dataset.type !== select.value);
    });
    search.addEventListener('input',filter); select.addEventListener('change',filter);
  });
  const workerCreateToggle = document.getElementById('worker-create-toggle');
  const workerCreatePanel = document.getElementById('worker-create-panel');
  if (workerCreateToggle && workerCreatePanel) workerCreateToggle.addEventListener('click', () => {
    if (!workerCreatePanel.open) workerCreatePanel.showModal();
  });
  if (workerCreatePanel) {
    workerCreatePanel.querySelectorAll('[data-worker-create-close]').forEach(button => {
      button.addEventListener('click', () => workerCreatePanel.close());
    });
  }
  document.querySelectorAll('[data-worker-edit]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById('worker-edit-' + button.dataset.workerEdit);
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
      button.textContent = panel.hidden ? 'Edit' : 'Close edit';
    });
  });
  const csrf = document.querySelector('meta[name="csrf-token"]')?.content || '';
  document.querySelectorAll('.filter-form select').forEach((select) => {
    select.addEventListener('change', () => select.form.requestSubmit());
  });
  document.querySelectorAll('[data-draft-reply]').forEach((button) => {
    button.addEventListener('click', async () => {
      const id = button.dataset.draftReply;
      const source = document.getElementById(`draft-source-${id}`);
      const text = document.getElementById(`draft-text-${id}`);
      button.disabled = true;
      source.textContent = 'Drafting…';
      try {
        const request = state.requests.find(r => r.request_id === Number(id));
        const result = {source:"Simulated AI · local template"};
        text.value = "Hello " + request.contact_name + ",\n\nThank you for reaching out on behalf of " + request.organization_name + ". Could we arrange a conversation about " + (request.pillar_name || "your partnership interests") + "?\n\nSR&C demo team";
        source.textContent = `Draft only · ${result.source}`;
      } catch (error) {
        source.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    });
  });
})();

}
function mapUI(signal,section){
(() => {
  const mapElement = document.getElementById('island-map');
  if (!mapElement || !window.L) return;

  const map = L.map(mapElement, { minZoom: 5, maxZoom: 11, scrollWheelZoom: false }).setView([-8.8, 159.5], 5);
  signal.addEventListener('abort',()=>map.remove());
  // CARTO's public Voyager endpoint now returns an API-key-required image, so
  // use the verified keyless OSM.DE raster endpoint rather than a false 200.
  const tiles = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
    minZoom: 5,
    maxZoom: 11,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  }).addTo(map);

  // Hide broken tile images on the first failure without touching the separate
  // vector layer, so already-loaded island zones remain visible and clickable.
  tiles.once('tileerror', () => {
    map.removeLayer(tiles);
    mapElement.classList.add('map-tiles-unavailable');
    const notice = L.control({ position: 'topright' });
    notice.onAdd = () => {
      const element = L.DomUtil.create('div', 'map-tile-fallback');
      element.setAttribute('role', 'status');
      element.textContent = 'Basemap unavailable. Island zones remain interactive.';
      return element;
    };
    notice.addTo(map);
  });

  const selectedHeading = document.getElementById('selected-island');
  const hint = document.getElementById('map-hint');
  const results = document.getElementById('project-results');
  const error = document.getElementById('map-error');
  const islandChoiceButtons = document.getElementById('island-choice-buttons');
  const choiceButtons = new Map();
  const islandZoneStyle = {
    color: '#215B33',
    weight: 2,
    fillColor: '#76a583',
    fillOpacity: 0.32,
  };
  const selectedZoneStyle = {
    color: '#0051BA',
    weight: 3,
    fillColor: '#0051BA',
    fillOpacity: 0.4,
  };
  let selectedZone = null;
  let activeProjectRequest = null;

  function showProjects(island, zone) {
    if (selectedZone && selectedZone !== zone) {
      selectedZone.closeTooltip();
      selectedZone.setStyle(islandZoneStyle);
    }
    selectedZone = zone;
    zone.setStyle(selectedZoneStyle);

    selectedHeading.textContent = island.island_name;
    hint.textContent = 'Loading active projects and approved field photos…';
    results.replaceChildren();
    error.hidden = true;
    choiceButtons.forEach((button, islandId) => {
      button.setAttribute('aria-pressed', String(islandId === String(island.island_id)));
    });
    zone.openTooltip();
    if (activeProjectRequest) activeProjectRequest.abort();
    const request = new AbortController();
    activeProjectRequest = request;
    Promise.resolve({projects:publicProjects(island.island_id)})
      .then((body) => {
        if (activeProjectRequest !== request) return;
        hint.textContent = body.projects.length
          ? `${body.projects.length} active ${body.projects.length === 1 ? 'project' : 'projects'} on this island.`
          : 'There are no active public projects here yet.';
        body.projects.forEach((project) => {
          // Use text nodes rather than HTML interpolation because project text
          // and captions originate in database rows.
          const article = document.createElement('article');
          article.className = 'project-result';
          const pillar = document.createElement('p');
          pillar.className = 'project-pillar';
          pillar.textContent = project.pillar_name;
          const heading = document.createElement('h3');
          heading.textContent = project.project_title;
          const summary = document.createElement('p');
          summary.textContent = project.public_summary;
          article.append(pillar, heading, summary);

          if (project.photos.length) {
            const grid = document.createElement('div');
            grid.className = project.photos.length === 1 ? 'photo-grid photo-grid-single' : 'photo-grid';
            project.photos.forEach((photo) => {
              const figure = document.createElement('figure');
              const image = document.createElement('img');
              image.className = 'map-photo';
              image.loading = 'lazy';
              image.decoding = 'async';
              const caption = document.createElement('figcaption');
              caption.className = 'photo-caption';
              {
                image.alt = photo.caption || `Approved field update for ${project.project_title}`;
                image.src = photo.photo_url;
                caption.textContent = photo.caption || 'Approved field photo';
              }
              figure.append(image, caption);
              grid.append(figure);
            });
            article.append(grid);
          }
          results.append(article);
        });
        requestAnimationFrame(() => map.invalidateSize({ pan: false }));
      })
      .catch((fetchError) => {
        if (fetchError.name === 'AbortError' || activeProjectRequest !== request) return;
        hint.textContent = '';
        error.textContent = fetchError.message;
        error.hidden = false;
        requestAnimationFrame(() => map.invalidateSize({ pan: false }));
      });
  }

  function showIslandListError() {
    islandChoiceButtons.replaceChildren();
    const message = document.createElement('p');
    message.className = 'muted';
    message.textContent = 'Island choices are unavailable. Try again when connected.';
    islandChoiceButtons.append(message);
  }

  const islandCacheKey = 'srca-map-islands-v1';
  Promise.resolve(state.islands).then((islands) => {
      const bounds = [];
      islandChoiceButtons.replaceChildren();
      islands.forEach((island, index) => {
        const center = [Number(island.center_lat), Number(island.center_lng)];
        const projectCount = Number(island.active_project_count);
        // Large island-level circles communicate regions, never exact project sites.
        const zone = L.circle(center, {
          radius: index < 2 ? 52000 : 62000,
          ...islandZoneStyle,
          keyboard: true,
        }).addTo(map);
        zone.bindTooltip(`${island.island_name} · ${projectCount} active`);
        zone.on('click', () => showProjects(island, zone));
        bounds.push(center);

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'island-choice';
        button.setAttribute('aria-pressed', 'false');
        const name = document.createElement('span');
        name.textContent = island.island_name;
        const count = document.createElement('small');
        count.textContent = `${projectCount} ${projectCount === 1 ? 'project' : 'projects'}`;
        button.append(name, count);
        button.addEventListener('click', () => {
          map.setView(center, Math.max(map.getZoom(), 5));
          showProjects(island, zone);
        });
        choiceButtons.set(String(island.island_id), button);
        islandChoiceButtons.append(button);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 5 });
    })
    .catch((fetchError) => {
      showIslandListError();
      error.textContent = fetchError.message;
      error.hidden = false;
    });
})();

}
function metrics_counterUI(signal,section){
(() => {
  const counters = Array.from(document.querySelectorAll('[data-count-up]'));
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!counters.length || motionPreference.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const prefix = counter.dataset.prefix || '';
      const suffix = counter.dataset.suffix || '';
      const duration = 1500;
      let startTime;

      const render = (value, complete = false) => {
        counter.textContent = `${prefix}${Math.round(value).toLocaleString()}${complete ? suffix : ''}`;
      };

      const animate = (now) => {
        if (motionPreference.matches) {
          render(target, true);
          return;
        }
        if (startTime === undefined) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - ((1 - progress) ** 3);
        render(target * easedProgress, progress === 1);
        if (progress < 1) window.requestAnimationFrame(animate);
      };

      render(0);
      window.requestAnimationFrame(animate);
    });
  }, { threshold: 0.25 });

  counters.forEach((counter) => observer.observe(counter));
})();

}
function project_galleryUI(signal,section){
(() => {
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealItems.length && !reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });

    revealItems.forEach((item) => {
      item.setAttribute('data-reveal-ready', '');
      revealObserver.observe(item);
    });
  }

  const dialog = document.querySelector('.project-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const links = [...document.querySelectorAll('.project-photo-link')];
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('#project-photo-caption');
  let index = 0;
  let opener;
  const show = (next) => {
    index = (next + links.length) % links.length;
    const link = links[index];
    image.src = link.href;
    image.alt = link.dataset.caption;
    caption.textContent = link.dataset.caption + ' · ' + (index + 1) + ' / ' + links.length;
  };
  links.forEach((link, i) => link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(i);
    dialog.showModal();
    dialog.querySelector('.project-lightbox-close').focus();
  }));
  dialog.querySelector('.project-lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.project-lightbox-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.project-lightbox-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();

}
function partnerUI(signal,section){
(() => {
  const form = document.querySelector('.partner-form');
  if (!form) return;

  const submitButton = form.querySelector('button[type="submit"]');

  const updateSubmitState = () => {
    const controls = Array.from(form.querySelectorAll('input, select, textarea'))
      .filter((control) => control.willValidate);
    const isValid = controls.every((control) => (
      control.validity.valid
      && (!control.required || control.type === 'checkbox' || control.value.trim().length > 0)
    ));

    submitButton.disabled = !isValid;
    submitButton.classList.toggle('button-blue', isValid);
  };

  form.addEventListener('input', updateSubmitState);
  form.addEventListener('change', updateSubmitState);
  updateSubmitState();
})();

}
