import { jsPDF } from 'jspdf';
import { SECS, SEC_RECO, getSecBand, pct } from './data';

export async function generatePDF(user, d) {
  if (!d) { alert('Report data unavailable. Please complete the assessment first.'); return; }
  
  try {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297;
    const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const dob = user.dob ? new Date(user.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';

    // ── helpers ──
    const h2r = h => { const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16); return [r, g, b]; };
    const pdfText = v => String(v ?? '').normalize('NFKD').replace(/[^\x20-\x7E]/g, '').replace(/\s+/g, ' ').trim();
    const sf = (style, size, color) => { doc.setFont('helvetica', style); doc.setFontSize(size); doc.setTextColor(...(color || [43, 51, 64])); };
    const tx = (str, x, y, opt) => doc.text(Array.isArray(str) ? str.map(pdfText) : pdfText(str), x, y, opt || {});
    const ln = (x1, y1, x2, y2, col, lw) => { doc.setDrawColor(...(col || [40, 44, 58])); doc.setLineWidth(lw || 0.3); doc.line(x1, y1, x2, y2); };
    const fillRect = (x, y, w, h, col) => { doc.setFillColor(...col); doc.rect(x, y, w, h, 'F'); };
    const rndRect = (x, y, w, h, col, scol) => { if (col) doc.setFillColor(...col); if (scol) doc.setDrawColor(...scol); else doc.setDrawColor(...(col || [15, 17, 24])); doc.roundedRect(x, y, w, h, 2, 2, col && scol ? 'FD' : col ? 'F' : 'S'); };

    const hBar = (x, y, val, max, w, col) => { doc.setFillColor(232, 237, 244); doc.roundedRect(x, y, w, 3, 1.5, 1.5, 'F'); if (val > 0) { doc.setFillColor(...h2r(col)); doc.roundedRect(x, y, (w * val / max), 3, 1.5, 1.5, 'F'); } };

    const pill = (txt, x, y, col) => { const rgb = h2r(col); const safeTxt = pdfText(txt); const tw = doc.getTextWidth(safeTxt) + 8; const bg = [Math.round(rgb[0] * 0.15 + 255 * 0.85), Math.round(rgb[1] * 0.15 + 255 * 0.85), Math.round(rgb[2] * 0.15 + 255 * 0.85)]; doc.setFillColor(...bg); doc.roundedRect(x, y - 3.5, tw, 5.5, 2.5, 2.5, 'F'); doc.setDrawColor(...rgb); doc.setLineWidth(0.25); doc.roundedRect(x, y - 3.5, tw, 5.5, 2.5, 2.5, 'S'); doc.setTextColor(...rgb); doc.setFontSize(7); doc.setFont('helvetica', 'bold'); tx(safeTxt, x + 4, y, { baseline: 'middle' }); };
    
    const loadPdfImg = src => new Promise(resolve => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => resolve(null); img.src = src; });

    /* ════ PAGE 1 ════ */
    const uniBannerSrc = '/assets/pdf-top-banner.png';
    const uniBanner = await loadPdfImg(uniBannerSrc);
    const headerY = uniBanner ? 31 : 0;

    fillRect(0, 0, W, H, [246, 248, 252]);
    if (uniBanner) {
      const ar = (uniBanner.width && uniBanner.height) ? (uniBanner.width / uniBanner.height) : 4.5;
      let bw = W - 24, bh = bw / ar;
      if (bh > 24) { bh = 24; bw = bh * ar; }
      try { doc.addImage(uniBanner, 'PNG', (W - bw) / 2, 4, bw, bh, undefined, 'FAST'); } catch(e){ console.warn(e); }
    }
    fillRect(0, headerY, W, 22, [31, 41, 55]);
    fillRect(0, headerY + 22, W, 0.8, [212, 168, 67]);
    sf('bold', 18, [212, 168, 67]); tx('Mind', 12, headerY + 13);
    sf('bold', 18, [244, 246, 250]); tx('Pulse', 12 + doc.getTextWidth('Mind'), headerY + 13);
    sf('normal', 8, [185, 192, 203]); tx('Faculty Stress Assessment Report', 12, headerY + 19);
    sf('normal', 8, [185, 192, 203]); tx('Date: ' + date, W - 12, headerY + 19, { align: 'right' });

    const init = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    doc.setFillColor(43, 39, 32); doc.setDrawColor(212, 168, 67); doc.setLineWidth(0.5); doc.circle(W - 20, headerY + 11, 6, 'FD');
    sf('bold', 7, [212, 168, 67]); tx(init, W - 20, headerY + 11.5, { align: 'center' });

    let y = headerY + 28;

    // ── User Details block ──
    rndRect(12, y, W - 24, 30, [255, 255, 255], [217, 224, 234]);
    sf('bold', 7.5, [108, 120, 138]); tx('PARTICIPANT DETAILS', 16, y + 5.5);
    ln(12, y + 8, W - 12, y + 8, [226, 232, 240], 0.3);
    const fields = [['Name', user.name], ['Age', String(user.age)], ['Gender', user.gender], ['DOB', dob], ['Institution', user.college], ['Department', user.dept]];
    fields.forEach((f, i) => {
      const col = i % 3; const row = Math.floor(i / 3);
      const fx = [16, 78, 140][col]; const fy = y + 13 + row * 10;
      sf('bold', 7, [108, 120, 138]); tx(f[0], fx, fy);
      sf('normal', 8.5, [43, 51, 64]); tx(f[1], fx, fy + 4.5);
    });
    y += 36;

    // ── DARK SECTION CONTAINER (Profile, Interpretation, Recommendations) ──
    const interpLines = doc.splitTextToSize(pdfText(d.prof.interp), W - 42);
    const interpH = 12 + interpLines.length * 4;
    const sugRows = d.prof.suggestions;
    const sugHeight = 8 + sugRows.length * 10 + 4;
    
    const darkBoxH = 50 + interpH + 14 + sugHeight + 10;
    rndRect(12, y, W - 24, darkBoxH, [15, 23, 36]); // Dark navy background
    
    let dy = y + 8;
    
    // PROFILE text
    sf('bold', 7.5, [20, 184, 166]); // Teal
    tx('PROFILE : ' + d.prof.label.toUpperCase(), 16, dy);
    dy += 3;
    ln(16, dy, W - 16, dy, [30, 41, 59], 0.3);
    
    // Chart
    dy += 22;
    const cx = W / 2, cy = dy, r = 16;
    doc.setDrawColor(30, 41, 59); doc.setLineWidth(5); doc.circle(cx, cy, r, 'S');
    const ringColor = [20, 184, 166]; // Teal
    doc.setDrawColor(...ringColor); doc.setLineWidth(5);
    const steps = Math.max(1, Math.round(d.totalPct / 100 * 360 / 3));
    for (let i = 0; i < steps; i++) { 
      const a1 = (-90 + i * 3) * Math.PI / 180; 
      const a2 = (-90 + (i + 1) * 3) * Math.PI / 180; 
      doc.line(cx + r * Math.cos(a1), cy + r * Math.sin(a1), cx + r * Math.cos(a2), cy + r * Math.sin(a2)); 
    }
    sf('bold', 14, [255, 255, 255]); tx(d.totalPct + '%', cx, cy + 1.5, { align: 'center' });
    sf('normal', 6, [156, 163, 175]); tx(d.prof.label, cx, cy + 6, { align: 'center' });
    
    dy += 22;
    
    // Interpretation Box
    rndRect(16, dy, W - 32, interpH, [25, 18, 12], [153, 102, 34]); // Dark brown bg, orange border
    doc.setFillColor(217, 146, 51); doc.circle(20, dy + 6, 1.2, 'F');
    sf('bold', 8.5, [217, 146, 51]); tx('Interpretation:', 24, dy + 7.5);
    
    sf('normal', 7.5, [210, 210, 210]);
    doc.setFillColor(217, 146, 51); doc.circle(20, dy + 14.5, 0.8, 'F');
    interpLines.forEach((l, i) => {
      tx(l, 24, dy + 16 + i * 4);
    });
    
    dy += interpH + 8;
    
    // Recommendations
    sf('bold', 7.5, [20, 184, 166]);
    tx('RECOMMENDATIONS', 16, dy);
    dy += 3;
    ln(16, dy, W - 16, dy, [30, 41, 59], 0.3);
    dy += 6;
    
    const colors = [
      [20, 184, 166], // Teal
      [212, 168, 67], // Gold
      [139, 92, 246], // Purple
      [239, 68, 68],  // Red
      [59, 130, 246]  // Blue
    ];
    
    sugRows.forEach((s, i) => {
      const cRgb = colors[i % colors.length];
      const pillH = 8;
      rndRect(16, dy, W - 32, pillH, [20, 25, 35], cRgb);
      doc.setFillColor(...cRgb);
      doc.circle(20.5, dy + pillH / 2, 2.5, 'F');
      
      sf('bold', 5.5, [255, 255, 255]); 
      if (i % colors.length === 1) sf('bold', 5.5, [0, 0, 0]); // Black text on gold
      const num = (i + 1).toString().padStart(2, '0');
      tx(num, 20.5, dy + pillH / 2 + 1, { align: 'center', baseline: 'middle' });
      
      sf('normal', 7.5, [230, 230, 230]);
      tx(s, 26, dy + pillH / 2 + 1, { baseline: 'middle' });
      
      dy += pillH + 3;
    });
    
    y += darkBoxH + 6;

    // ── CATEGORY-WISE ANALYSIS BLOCK ──
    const catBlockH = 10 + (SECS.length * 10) + 6;
    rndRect(12, y, W - 24, catBlockH, [255, 255, 255], [217, 224, 234]);

    sf('bold', 7.5, [108, 120, 138]); tx('CATEGORY-WISE ANALYSIS', 16, y + 5.5);
    ln(12, y + 8, W - 12, y + 8, [226, 232, 240], 0.3);

    const barAreaX = 12 + 4;
    const nameColW = 52;
    const scoreColW = 16;
    const barW = (W - 24) - nameColW - scoreColW - 12;
    const barX = barAreaX + nameColW;
    const scoreX = barX + barW + 4;

    SECS.forEach((sec, i) => {
      const score = d.secScores[sec.id];
      const pctVal = pct(score, 50);
      const rowY = y + 13 + i * 10;
      const secRgb = h2r(sec.color);

      doc.setFillColor(...secRgb);
      doc.circle(barAreaX + 2, rowY + 1, 1.2, 'F');
      sf('bold', 7.5, secRgb);
      tx(sec.id + ': ' + sec.name, barAreaX + 6, rowY + 1.5);

      hBar(barX, rowY - 1.5, score, 50, barW, sec.color);

      sf('bold', 6.5, [255, 255, 255]);
      const fillLen = (barW * score / 50);
      if (fillLen > 8) {
        tx(pctVal + '%', barX + fillLen / 2, rowY + 1, { align: 'center' });
      }

      sf('bold', 7.5, secRgb);
      tx(pctVal + '%', scoreX + scoreColW - 2, rowY + 1.5, { align: 'right' });
    });

    y += catBlockH + 4;

    // ── footer p1 ──
    fillRect(0, H - 8, W, 8, [240, 243, 248]);
    sf('normal', 6.5, [124, 135, 151]); tx('MindPulse Psychometric Assessment - Confidential - Page 1 of 2', W / 2, H - 3, { align: 'center' });

    /* ════ PAGE 2 ════ */
    // User requested in history (Conversation ebff2d3d...) to remove SECTION SCORES on page 2.
    // The previous pure JS didn't have section scores on page 2, just Category recommendations.
    doc.addPage();
    fillRect(0, 0, W, H, [246, 248, 252]);
    fillRect(0, 0, W, 22, [31, 41, 55]);
    fillRect(0, 22, W, 0.8, [212, 168, 67]);
    sf('bold', 12, [212, 168, 67]); tx('MindPulse', 12, 13);
    sf('normal', 8, [185, 192, 203]); tx('Category-wise Recommendations', 12, 19);
    sf('normal', 8, [185, 192, 203]); tx(user.name + ' - ' + date, W - 12, 19, { align: 'right' });

    y = 28;

    const LINE_H = 3.4;
    const RECO_INDENT = 10;
    const BULLET_X_OFFSET = 7.5;

    for (let si = 0; si < SECS.length; si++) {
      const sec = SECS[si];
      const score = d.secScores[sec.id];
      const p2 = pct(score, 50);
      const band = getSecBand(score);
      const reco = SEC_RECO[sec.id][band];
      const badgeTxt = band === 'high' ? 'High' : band === 'mod' ? 'Moderate' : 'Low';
      const badgeCol = band === 'high' ? '#3ec9a7' : band === 'mod' ? '#d4a843' : '#e8624a';

      const mediaW = (W - 24) * 0.22;
      const detailsW = (W - 24) - mediaW;
      const textMaxW = detailsW - RECO_INDENT - 6;

      let totalRecoLines = 0;
      const recoLineBlocks = [];
      for (let ri = 0; ri < reco.items.length; ri++) {
        const lines = doc.splitTextToSize(pdfText(reco.items[ri]), textMaxW);
        recoLineBlocks.push(lines);
        totalRecoLines += lines.length;
      }

      const itemGapTotal = reco.items.length * 1.0;
      const recoContentH = totalRecoLines * LINE_H + itemGapTotal;
      const CARD_H = 3 + 5 + 5 + 5 + recoContentH + 3;

      const mediaX = 12;
      const detailsX = 12 + mediaW;
      const secRgb = h2r(sec.color);

      rndRect(12, y, W - 24, CARD_H, [255, 255, 255], [217, 224, 234]);

      const secImg = await loadPdfImg('/' + sec.img);
      if (secImg) {
        try { doc.addImage(secImg, 'PNG', mediaX + 1, y + 1, mediaW - 2, CARD_H - 2, undefined, 'FAST'); } catch (e) { console.warn(e); }
      } else {
        fillRect(mediaX + 1, y + 1, mediaW - 2, CARD_H - 2, [235, 239, 245]);
        sf('bold', 8, secRgb); tx(sec.id, mediaX + (mediaW / 2), y + (CARD_H / 2), { align: 'center' });
      }

      fillRect(detailsX, y, 2.5, CARD_H, secRgb);

      sf('bold', 8.5, secRgb);
      tx('CAT ' + sec.id + ': ' + sec.name, detailsX + 5, y + 5);

      const bpill = pdfText(badgeTxt + ' - ' + p2 + '%');
      const bpillW = doc.getTextWidth(bpill) + 8;
      pill(badgeTxt + ' - ' + p2 + '%', detailsX + detailsW - bpillW - 2, y + 4.5, badgeCol);

      sf('bold', 7, [212, 168, 67]);
      tx('Recommendations (' + badgeTxt + ' Band):', detailsX + 5, y + 16);

      let recoY = y + 21;
      for (let ri = 0; ri < recoLineBlocks.length; ri++) {
        const lines = recoLineBlocks[ri];
        doc.setFillColor(...secRgb);
        doc.circle(detailsX + BULLET_X_OFFSET, recoY + 0.5, 0.8, 'F');
        sf('normal', 7, [50, 60, 75]);
        tx(lines, detailsX + RECO_INDENT, recoY);
        recoY += lines.length * LINE_H + 1.0;
      }

      y += CARD_H + 2;
    }

    sf('normal', 7, [50, 60, 75]); tx('For any further clarification or counselling sessions contact: 9014351423 & 9959590826', 12, H - 12);

    fillRect(0, H - 8, W, 8, [240, 243, 248]);
    sf('normal', 6.5, [124, 135, 151]); tx('MindPulse Psychometric Assessment - Confidential - Page 2 of 2', W / 2, H - 3, { align: 'center' });

    const filename = 'mindpulse-report-' + user.name.replace(/\s+/g, '-').toLowerCase() + '.pdf';
    doc.save(filename);
  } catch (err) {
    console.error('PDF generation failed', err);
    alert('PDF generation failed. Please open the browser console for details.');
  }
}
