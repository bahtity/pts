/* Identity: title, authors, copyright holder, licence, contact, logo and the course QR code.
   Values come from data/identity.js and data/people/ (and data/organizations/). Missing or placeholder
   values are shown as visibly marked, never invented. */
(function () {
  'use strict';

  var PTC = window.PTC;

  function identity() {
    return PTC.data('identity', 'identity');
  }

  function personOrOrg(kind, slug) {
    if (!slug) return null;
    return PTC.data(kind === 'organization' ? 'organization' : 'person', slug) || null;
  }

  PTC.identity = {
    get: identity,

    title: function () { return PTC.field(identity().title); },
    shortTitle: function () { return PTC.field(identity().shortTitle); },

    /* Splits "Main title: subtitle" for covers; no colon → no subtitle */
    titleParts: function () {
      var t = PTC.identity.title();
      var i = t.indexOf(':');
      if (i < 0) return { main: t, sub: '' };
      return { main: t.slice(0, i).trim(), sub: t.slice(i + 1).trim() };
    },

    authors: function () {
      return (identity().authors || []).map(function (slug) {
        var p = personOrOrg('person', slug);
        return {
          slug: slug,
          name: p ? PTC.field(p.name) : slug,
          placeholder: !p || !!p.placeholder
        };
      });
    },

    /* { name, missing } — name in the current language, falling back to the other language field */
    holder: function () {
      var h = identity().copyrightHolder || {};
      var rec = personOrOrg(h.kind, h.slug);
      if (!rec) return { name: '', missing: true };
      var name = PTC.field(rec.name) || rec.name.en || rec.name.ar || '';
      return { name: name, missing: !name };
    },

    holderLatin: function () {
      var h = identity().copyrightHolder || {};
      var rec = personOrOrg(h.kind, h.slug);
      return rec && rec.name ? (rec.name.en || rec.name.ar || '') : '';
    },

    licence: function () { return PTC.field(identity().licence); },

    logo: function () { return identity().logo || { src: '', placeholder: true }; },

    /* false when the course deliberately has no logo (logo.none) */
    hasLogo: function () { var l = identity().logo; return !(l && l.none); },

    /* Contact items that may be printed (consent recorded); website is always public */
    printableContact: function () {
      var id = identity();
      var c = id.contact || {};
      var out = [];
      if (c.website) out.push({ kind: 'website', value: c.website });
      if (id.consent && id.consent.printContact) {
        if (c.email) out.push({ kind: 'email', value: c.email });
        if (c.phone) out.push({ kind: 'phone', value: c.phone });
      }
      return out;
    },

    /* QR payload rule (03-identity-and-branding.md §2): website if confirmed; otherwise
       "PTC-2026 | v1.0 | © 2026 <holder>". With consent to encode the contact, the code is a MECARD
       contact card (scanning offers "add contact": name, phone, email) with the course reference as a note. */
    qrPayload: function () {
      var id = identity();
      var c = id.contact || {};
      if (c.website) return c.website;
      var holder = PTC.identity.holderLatin();
      var ref = id.courseId + ' | v' + id.version + ' | © ' + id.copyrightYear + (holder ? ' ' + holder : '');
      if (id.consent && id.consent.encodeContactInQr && (c.phone || c.email)) {
        var esc = function (v) { return String(v).replace(/([\\;,:])/g, '\\$1'); }; // MECARD reserved characters
        return 'MECARD:' + (holder ? 'N:' + esc(holder) + ';' : '') + (c.phone ? 'TEL:' + esc(c.phone) + ';' : '') +
          (c.email ? 'EMAIL:' + esc(c.email) + ';' : '') + 'NOTE:' + esc(ref) + ';;';
      }
      return ref;
    },

    /* Markup for the copyright line; a missing holder is shown as a marked placeholder. The phone follows the
       name when consent to print it is recorded; { contact: false } leaves it out where the contact is listed anyway.
       A left-to-right mark keeps the "+" in front of the number in right-to-left text, PowerPoint included. */
    copyrightHtml: function (opts) {
      var h = PTC.identity.holder();
      var holderHtml = h.missing
        ? '<mark>' + PTC.escapeHtml(PTC.tt('identity.holderMissing')) + '</mark>'
        : PTC.escapeHtml(h.name);
      var phone = opts && opts.contact === false ? null
        : PTC.identity.printableContact().filter(function (c) { return c.kind === 'phone'; })[0];
      if (phone && !h.missing) holderHtml += ' · <bdi dir="ltr">\u200E' + PTC.escapeHtml(phone.value) + '</bdi>';
      return PTC.t('identity.copyright', { year: identity().copyrightYear, holder: PTC.raw(holderHtml) });
    }
  };

  /* ---------- Rendering helpers ---------- */

  /* variant "mark": the symbol alone (logo.mark), for small places such as the header */
  PTC.renderLogo = function (className, variant) {
    var logo = PTC.identity.logo();
    if (logo.none) return null;
    return PTC.el('img', {
      class: className,
      src: variant === 'mark' && logo.mark ? logo.mark : logo.src,
      alt: logo.placeholder ? PTC.tt('identity.logoPlaceholderAlt') : PTC.tt('identity.logoAlt'),
      width: '96',
      height: '96'
    });
  };

  /* SVG QR code element (or null if the library is missing) */
  PTC.renderQr = function (className, payload) {
    if (typeof window.qrcode !== 'function') return null;
    var text = payload || PTC.identity.qrPayload();
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
    var qr = window.qrcode(0, 'M');
    qr.addData(text, 'Byte');
    qr.make();
    var box = PTC.el('div', {
      class: className,
      role: 'img',
      'aria-label': PTC.tt('identity.qrTitle')
    });
    box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    var svg = box.querySelector('svg');
    if (svg) svg.setAttribute('aria-hidden', 'true');
    return box;
  };

  /* Text with a "placeholder" or "not set" marker as needed */
  PTC.markedValue = function (value, isPlaceholder) {
    var wrap = PTC.el('span');
    if (!value) {
      wrap.appendChild(PTC.el('span', { class: 'placeholder-text', text: PTC.tt('identity.notSet') }));
      return wrap;
    }
    wrap.appendChild(PTC.el('span', { class: isPlaceholder ? 'placeholder-text' : null, text: value }));
    if (isPlaceholder) {
      wrap.appendChild(document.createTextNode(' '));
      wrap.appendChild(PTC.el('span', { class: 'chip chip--placeholder', text: PTC.tt('identity.placeholder') }));
    }
    return wrap;
  };
})();
