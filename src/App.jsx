import { useRef, useEffect, useState, useCallback } from 'react';
import { toPng } from 'html-to-image';
import './App.css';

/* ═══════════════════════════════════════════════════════════════
   بيانات الشجرة
   type: 'branch' = أخضر (تفريع)
         'hukm'   = وردي (حكم)
         'rasmi'  = رمادي (قريبًا)
   ═══════════════════════════════════════════════════════════════ */
const TREE = {
  id: 'root', type: 'branch', label: 'باب وقف حمزة وهشام',
  children: [
    {
      id: 'qiyasi', type: 'branch', label: 'المذهب القياسي',
      children: [
        /* ── أوّل الكلمة ─────────────────────────── */
        {
          id: 'awwal', type: 'branch', label: 'الهمزة في أوّل الكلمة', note: 'وهو أبسط الأبواب',
          badge: 'الإمام حمزة فقط',
          children: [
            {
              id: 'aw-a', type: 'branch', label: 'أ – ساكنة',
              children: [
                {
                  id: 'aw-a-h', type: 'hukm',
                  label: 'إبدال حرف مد مناسب\nلحركة ما قبلها',
                  ex: 'ائتوني • اؤتُمن • ائتنا',
                  children: [],
                },
              ],
            },
            {
              id: 'aw-b', type: 'branch', label: 'ب – متحركة\nوقبلها ساكن',
              children: [
                {
                  id: 'aw-b1', type: 'branch', label: '١ – (ال) التعريف',
                  children: [
                    {
                      id: 'aw-b1-h', type: 'hukm',
                      label: 'حمزة: نقل وسكت\nخلاّد: يمتنع السكت',
                      ex: 'الأرض • الإنسان • الآخرة',
                      children: [],
                    },
                  ],
                },
                {
                  id: 'aw-b2', type: 'branch', label: '٢ – ميم الجمع',
                  children: [
                    {
                      id: 'aw-b2-h', type: 'hukm',
                      label: 'خلف: تحقيق وسكت\nخلاّد: تحقيق فقط',
                      ex: 'عليكم أنفسَكم',
                      children: [],
                    },
                  ],
                },
                {
                  id: 'aw-b3', type: 'branch', label: '٣ – ساكن صحيح',
                  children: [
                    {
                      id: 'aw-b3-h', type: 'hukm',
                      label: 'خلف: نقل وتحقيق وسكت\nخلاّد: نقل وتحقيق',
                      ex: 'خلوا إلى • من رجزٍ أليم',
                      children: [],
                    },
                  ],
                },
              ],
            },
          ],
        },

        /* ── وسط وآخر الكلمة ─────────────────────── */
        {
          id: 'wasat', type: 'branch', label: 'الهمزة في وسط\nأو آخر الكلمة',
          badge: 'حمزة كاملًا ويدخل معه هشام في المتطرفة فقط',
          children: [
            {
              id: 'ws-a', type: 'branch', label: 'أ – ساكنة',
              children: [
                {
                  id: 'ws-a-h', type: 'hukm',
                  label: 'الإبدال',
                  ex: 'يؤمنون • المؤمنون • نبئ • اقرأ',
                  children: [
                    {
                      id: 'ws-a-tnb', type: 'branch', label: 'تنبيهات',
                      children: [
                        {
                          id: 'ws-a-t1', type: 'hukm',
                          label: 'أنبئهم\nوجهان عند الوقف',
                          ex: 'أنبيهُم • أنبيهِم',
                          children: [],
                        },
                        {
                          id: 'ws-a-t2', type: 'hukm',
                          label: 'ورئيا\nوجهان',
                          ex: 'إظهار • إدغام',
                          children: [],
                        },
                        {
                          id: 'ws-a-t3', type: 'hukm',
                          label: 'تؤوي\nوجهان',
                          ex: 'إظهار • إدغام',
                          children: [],
                        },
                        {
                          id: 'ws-a-t4', type: 'hukm',
                          label: 'الرؤيا وما اشتق منها\nوجهان',
                          ex: 'إظهار • إدغام',
                          children: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'ws-b', type: 'branch', label: 'ب – متحركة\nوقبلها ساكن',
              children: [
                {
                  id: 'ws-b1', type: 'branch', label: '١ – ساكن صحيح',
                  ex: 'قرآن • ظمئان • المرء • دفء',
                  children: [
                    {
                      id: 'ws-b1-h', type: 'hukm',
                      label: 'نقل حركة الهمزة\nمع حذف الهمزة',
                      children: [
                        {
                          id: 'ws-b1-tnb', type: 'hukm',
                          label: 'تنبيه: المتطرفة\nفيها الروم والإشمام',
                          ex: 'المرء → المرّ / المرِ\nدفء → دفّ / دفُ / إشمام',
                          children: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'ws-b2', type: 'branch', label: '٢ – قبلها ألف',
                  children: [
                    {
                      id: 'ws-b2a', type: 'branch', label: 'أ – وسط الكلمة',
                      ex: 'الملائكة • يشاءون',
                      children: [
                        {
                          id: 'ws-b2a-h', type: 'hukm',
                          label: 'تسهيل الهمزة\nمع المد والقصر',
                          children: [],
                        },
                      ],
                    },
                    {
                      id: 'ws-b2b', type: 'branch', label: 'ب – متطرفة\n(آخر الكلمة)',
                      children: [
                        {
                          id: 'ws-b2b1', type: 'hukm',
                          label: 'مفتوحة:\nثلاثة الإبدال\n(قصر / توسط / إشباع)',
                          ex: 'جاء • شاء • السماء',
                          children: [],
                        },
                        {
                          id: 'ws-b2b2', type: 'hukm',
                          label: 'مكسورة أو مضمومة:\nخمسة القياس\n(٣ إبدال + تسهيل بروم\nمع إشباع وقصر)',
                          children: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'ws-b3', type: 'branch', label: '٣ – واو أو ياء',
                  children: [
                    {
                      id: 'ws-b3a', type: 'branch', label: 'أ – زائدتان\n(ليس في فعل)',
                      children: [
                        {
                          id: 'ws-b3a-h', type: 'hukm',
                          label: 'إبدال ثم إدغام\n+ وجه الروم',
                          ex: 'قروء • خطيئة • هنيئًا\nمريئًا • النسيء • بريء',
                          children: [],
                        },
                      ],
                    },
                    {
                      id: 'ws-b3b', type: 'branch', label: 'ب – أصليتان\n(في أصل الكلمة)',
                      children: [
                        {
                          id: 'ws-b3b-h', type: 'hukm',
                          label: 'وجهان:\nنقل / إدغام',
                          ex: 'شيء • شيئًا • سوء',
                          children: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'ws-c', type: 'branch', label: 'ج – متحركة\nوقبلها متحرك',
              children: [
                {
                  id: 'ws-c1', type: 'branch', label: 'وسط الكلمة',
                  children: [
                    { id: 'ws-c1a', type: 'hukm', label: 'أ – الإبدال\n(حالتان)', children: [] },
                    { id: 'ws-c1b', type: 'hukm', label: 'ب – التسهيل\n(خمس حالات)', children: [] },
                    { id: 'ws-c1c', type: 'hukm', label: 'ج – التسهيل والإبدال\n(حالتان)', children: [] },
                  ],
                },
                {
                  id: 'ws-c2', type: 'branch', label: 'آخر الكلمة',
                  children: [
                    { id: 'ws-c2a', type: 'hukm', label: 'أ – إبدال حرف مد', children: [] },
                    { id: 'ws-c2b', type: 'hukm', label: 'ب – تسهيل بروم\n(مكسورة أو مضمومة)', children: [] },
                    { id: 'ws-c2c', type: 'hukm', label: 'ج – إبدال حرفًا متحركًا', children: [] },
                  ],
                },
              ],
            },
          ],
        },

        /* ── متوسط بزائد ──────────────────────────── */
        {
          id: 'mutawasit', type: 'branch', label: 'الهمزة متوسطة\nبحرف زائد',
          badge: 'الإمام حمزة فقط',
          children: [
            {
              id: 'mt-intro', type: 'branch', label: 'حروف "سوف أُبليكه"',
              children: [
                { id: 'mt-1', type: 'hukm', label: '١ – التحقيق', children: [] },
                { id: 'mt-2', type: 'hukm', label: '٢ – معاملتها كأنها\nمتوسطة بنفسها', children: [] },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'rasmi', type: 'rasmi', label: 'المذهب الرسمي', soon: true, children: [],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════
   مكوّن العقدة
   ═══════════════════════════════════════════════════════════════ */
function Node({ node, nrefs, depth = 0 }) {
  const attach = useCallback(
    (el) => { if (el) nrefs.current[node.id] = el; },
    [node.id, nrefs],
  );

  return (
    <div className="tcol">
      {/* صندوق العقدة */}
      <div className={`nd nd-${node.type} lvl-${depth}`} ref={attach}>
        <div className="nd-lbl">{node.label}</div>
        {node.note  && <div className="nd-note">{node.note}</div>}
        {node.ex    && <div className="nd-ex">◂ {node.ex}</div>}
        {node.badge && <div className="nd-badge">{node.badge}</div>}
        {node.soon  && <div className="nd-soon">قريبًا</div>}
      </div>

      {/* الأبناء */}
      {node.children?.length > 0 && (
        <div className="tch">
          {node.children.map((c) => (
            <Node key={c.id} node={c} nrefs={nrefs} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   التطبيق الرئيسي
   ═══════════════════════════════════════════════════════════════ */
export default function App() {
  const contRef = useRef(null);
  const innerRef = useRef(null);
  const nrefs   = useRef({});
  const [paths, setPaths]     = useState([]);
  const [svgH,  setSvgH]     = useState(0);

  /* ── zoom & pan state ── */
  const [scale, setScale]       = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const isPanning = useRef(false);
  const panStart  = useRef({ x: 0, y: 0 });
  const lastTranslate = useRef({ x: 0, y: 0 });

  const printRef = useRef(null);

  const handlePrint = useCallback(async () => {
    const el = printRef.current;
    if (!el) return;

    /* نرجع الزوم للوضع الأصلي ثم ننتظر إعادة الرسم */
    setScale(1);
    setTranslate({ x: 0, y: 0 });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    /* نُظهر عنوان وتذييل الطباعة + نوسّع العرض */
    el.classList.add('capturing');

    /* ننتظر حتى يتمدد العرض بالكامل */
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    /* نحسب الأبعاد الحقيقية بفحص كل العقد */
    const allNodes = el.querySelectorAll('.nd');
    const elRect = el.getBoundingClientRect();
    let maxRight = elRect.right;
    let maxBottom = elRect.bottom;
    allNodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.right > maxRight) maxRight = r.right;
      if (r.bottom > maxBottom) maxBottom = r.bottom;
    });
    const captureW = Math.ceil(maxRight - elRect.left) + 40;
    const captureH = Math.ceil(maxBottom - elRect.top) + 60;

    try {
      const dataUrl = await toPng(el, {
        backgroundColor: '#ffffff',
        pixelRatio: 4,
        width: captureW,
        height: captureH,
      });

      el.classList.remove('capturing');

      const win = window.open('', '_blank');
      if (!win) return;
      win.document.write(`<!DOCTYPE html>
<html dir="rtl">
<head>
  <meta charset="utf-8">
  <title>باب وقف حمزة وهشام</title>
  <style>
    @page { size: landscape; margin: 8mm; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { display: flex; justify-content: center; align-items: center;
           min-height: 100vh; background: #fff; }
    img  { max-width: 100%; max-height: 100vh; object-fit: contain; }
  </style>
</head>
<body>
  <img src="${dataUrl}" onload="setTimeout(()=>{window.print();window.close()},400)">
</body>
</html>`);
      win.document.close();
    } catch (err) {
      el.classList.remove('capturing');
      console.error('Print capture failed', err);
    }
  }, []);

  /* wheel zoom */
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    setScale((s) => Math.min(3, Math.max(0.2, s - e.deltaY * 0.001)));
  }, []);

  /* pan: mouse */
  const handleMouseDown = useCallback((e) => {
    isPanning.current = true;
    panStart.current  = { x: e.clientX, y: e.clientY };
    lastTranslate.current = { ...translate };
  }, [translate]);

  const handleMouseMove = useCallback((e) => {
    if (!isPanning.current) return;
    setTranslate({
      x: lastTranslate.current.x + (e.clientX - panStart.current.x),
      y: lastTranslate.current.y + (e.clientY - panStart.current.y),
    });
  }, []);

  const handleMouseUp = useCallback(() => { isPanning.current = false; }, []);

  /* pan: touch */
  const touchState = useRef({ dist: 0, scale: 1, tx: 0, ty: 0, cx: 0, cy: 0 });

  const handleTouchStart = useCallback((e) => {
    if (e.touches.length === 1) {
      isPanning.current = true;
      panStart.current  = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      lastTranslate.current = { ...translate };
    }
    if (e.touches.length === 2) {
      isPanning.current = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchState.current = {
        dist: Math.hypot(dx, dy),
        scale,
        tx: translate.x, ty: translate.y,
        cx: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        cy: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
    }
  }, [translate, scale]);

  const handleTouchMove = useCallback((e) => {
    if (e.touches.length === 1 && isPanning.current) {
      setTranslate({
        x: lastTranslate.current.x + (e.touches[0].clientX - panStart.current.x),
        y: lastTranslate.current.y + (e.touches[0].clientY - panStart.current.y),
      });
    }
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const newDist = Math.hypot(dx, dy);
      const ratio = newDist / touchState.current.dist;
      setScale(Math.min(3, Math.max(0.2, touchState.current.scale * ratio)));
    }
  }, []);

  const handleTouchEnd = useCallback(() => { isPanning.current = false; }, []);

  /* attach wheel listener (passive: false) */
  useEffect(() => {
    const el = contRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  const draw = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const base = inner.getBoundingClientRect();
    const ps   = [];

    function walk(node) {
      if (!node.children?.length) return;
      const pEl = nrefs.current[node.id];
      if (!pEl) return;
      const pr  = pEl.getBoundingClientRect();
      const px  = (pr.left - base.left + pr.width / 2) / scale;
      const py  = (pr.bottom - base.top) / scale;

      const kids = node.children.map((c) => {
        const el = nrefs.current[c.id];
        if (!el) return null;
        const r  = el.getBoundingClientRect();
        return {
          x: (r.left - base.left + r.width / 2) / scale,
          y: (r.top - base.top) / scale,
        };
      }).filter(Boolean);

      if (!kids.length) return;

      const midY = py + (kids[0].y - py) * 0.5;
      ps.push(`M${px},${py} V${midY}`);
      if (kids.length > 1)
        ps.push(`M${kids[0].x},${midY} H${kids[kids.length - 1].x}`);
      kids.forEach((k) => ps.push(`M${k.x},${midY} V${k.y}`));

      node.children.forEach(walk);
    }

    walk(TREE);
    setPaths(ps);
    setSvgH(inner.scrollHeight / scale);
  }, [scale]);

  useEffect(() => {
    const id = requestAnimationFrame(draw);
    const ro  = new ResizeObserver(draw);
    if (innerRef.current) ro.observe(innerRef.current);
    return () => { cancelAnimationFrame(id); ro.disconnect(); };
  }, [draw]);

  return (
    <div className="page">
      {/* ── شريط التحديث ── */}
      <div className="update-banner">
        ⚠ هذا الملف لا يزال تحت التحديث – ما لم يكتمل سيُضاف قريبًا بإذن الله
      </div>

      {/* ── رأس الصفحة ── */}
      <header className="ph">
        <h1>باب وقف حمزة وهشام</h1>
        <p>تقسيم المذهب القياسي لحمزة وهشام من الشاطبية</p>
        <button
          className="print-btn"
          onClick={handlePrint}
        >
          🖨 طباعة
        </button>
      </header>

      {/* ── المنطقة القابلة للطباعة ── */}
      <div ref={printRef} style={{ background: '#fff' }}>
        {/* عنوان يظهر فقط في الصورة المطبوعة */}
        <div className="print-header">
          <div className="print-header-title">باب وقف حمزة وهشام</div>
          <div className="print-header-sub">تقسيم المذهب القياسي لحمزة وهشام من الشاطبية</div>
        </div>

        {/* ── الشجرة ── */}
        <div
          className="tcont"
          ref={contRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: isPanning.current ? 'grabbing' : 'grab' }}
        >
          <div
            ref={innerRef}
            style={{
              transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
              transformOrigin: 'top center',
              position: 'relative',
            }}
          >
            {/* SVG الخطوط */}
            <svg
              style={{
                position: 'absolute', top: 0, left: 0,
                width: '100%', height: svgH,
                pointerEvents: 'none', zIndex: 0, overflow: 'visible',
              }}
            >
              {paths.map((d, i) => (
                <path key={i} d={d} stroke="#555" strokeWidth={1} fill="none" strokeLinecap="square" />
              ))}
            </svg>

            {/* العقد */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Node node={TREE} nrefs={nrefs} depth={0} />
            </div>
          </div>
        </div>

        {/* تذييل الطباعة */}
        <div className="print-footer">
          <span>من إعداد: <strong>محمد صابر</strong></span>
          <span> · تحت إشراف أكاديمية <strong>«دار القرءان»</strong> للشيخ الدكتور: <strong>هلال محروس</strong></span>
        </div>
      </div>

      {/* ── التذييل ── */}
      <footer className="pf">
        <p className="pf-credit">من إعداد: <strong>محمد صابر</strong></p>
        <p className="pf-super">تحت إشراف أكاديمية <strong>«دار القرءان»</strong> للشيخ الدكتور: <strong>هلال محروس</strong></p>
      </footer>
    </div>
  );
}
