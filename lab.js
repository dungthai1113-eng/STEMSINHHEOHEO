import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* =========================================================
   1. CẤU HÌNH 3 BÀI THÍ NGHIỆM SINH HỌC
========================================================= */
const CHEMICALS = {
  glucose: {
    id: 'glucose',
    name: 'Dung dịch Glucose',
    shortLabel: 'GLUCOSE\n(C6H12O6)',
    color: 0xf4faff,
    capColor: 0x3b82f6,
    opacity: 0.32,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót dung dịch Glucose'
  },
  water: {
    id: 'water',
    name: 'Nước cất (H2O)',
    shortLabel: 'NƯỚC CẤT\n(H2O)',
    color: 0xdff4ff,
    capColor: 0x38bdf8,
    opacity: 0.28,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót Nước cất'
  },
  benedict: {
    id: 'benedict',
    name: 'Thuốc thử Benedict',
    shortLabel: 'BENEDICT\n(CuSO4 / kiềm)',
    color: 0x1688e8,
    capColor: 0x1d4ed8,
    opacity: 0.82,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót Thuốc thử Benedict (màu xanh lam)'
  },
  oil: {
    id: 'oil',
    name: 'Dầu ăn (Lipid)',
    shortLabel: 'DẦU ĂN\n(LIPID)',
    color: 0xf4c430,
    capColor: 0xd97706,
    opacity: 0.86,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót Dầu ăn'
  },
  ethanol: {
    id: 'ethanol',
    name: 'Cồn (Ethanol 96%)',
    shortLabel: 'CỒN\n(ETHANOL)',
    color: 0xeaf6ff,
    capColor: 0x10b981,
    opacity: 0.25,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót Cồn (Ethanol)'
  },
  eggwhite: {
    id: 'eggwhite',
    name: 'Lòng trắng trứng',
    shortLabel: 'LÒNG TRẮNG\nTRỨNG',
    color: 0xf6eed4,
    capColor: 0xeab308,
    opacity: 0.62,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót dung dịch Lòng trắng trứng'
  },
  naoh: {
    id: 'naoh',
    name: 'Dung dịch NaOH 10%',
    shortLabel: 'NaOH 10%\n(Kiềm)',
    color: 0xeef6ff,
    capColor: 0xef4444,
    opacity: 0.3,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót dung dịch NaOH 10%'
  },
  cuso4: {
    id: 'cuso4',
    name: 'Dung dịch CuSO4 1%',
    shortLabel: 'CuSO4 1%\n(Đồng sunfat)',
    color: 0x3ea8f5,
    capColor: 0x2563eb,
    opacity: 0.72,
    hint: 'Click để cầm lọ · Giữ chuột trái để rót dung dịch CuSO4 1%'
  }
};

const EXPERIMENTS = {
  glucose: {
    id: 'glucose',
    kicker: 'THÍ NGHIỆM 01 · PHÉP THỬ BENEDICT',
    title: 'Nhận diện đường Glucose',
    subtitle: 'Thực hiện trên 2 ống nghiệm (Ống 1: Mẫu thử Glucose, Ống 2: Đối chứng Nước cất) với thuốc thử Benedict và đun nóng bằng đèn cồn.',
    hasLamp: true,
    bottles: ['glucose', 'water', 'benedict'],
    tubes: [
      { id: 'tube1', label: 'Ống 1 (Mẫu thử)', short: '1 - MẪU THỬ' },
      { id: 'tube2', label: 'Ống 2 (Đối chứng)', short: '2 - ĐỐI CHỨNG' }
    ],
    paper: {
      heading: 'HƯỚNG DẪN THÍ NGHIỆM 01',
      title: 'NHẬN BIẾT ĐƯỜNG GLUCOSE\n(Phép thử Benedict)',
      materials: 'Dung dịch Glucose, Nước cất, Thuốc thử Benedict, 2 ống nghiệm, Đèn cồn.',
      steps: [
        'Bước 1: Click chọn lọ Dung dịch Glucose, giữ chuột trái để rót vào Ống 1 (Mẫu thử).',
        'Bước 2: Chọn lọ Nước cất, click sang Ống 2 (Đối chứng) rồi giữ chuột trái để rót.',
        'Bước 3: Chọn lọ Thuốc thử Benedict, rót lần lượt vào cả Ống 1 và Ống 2 (cả 2 có màu xanh lam).',
        'Bước 4: Click vào Đèn cồn để châm lửa.',
        'Bước 5: Giữ chuột trái kéo từng ống nghiệm hơ trên ngọn lửa đèn cồn cho đến khi sôi và đổi màu.'
      ],
      expect: '• Ống 1 (Glucose): Xanh lam → Xanh lục → Vàng cam → Kết tủa ĐỎ GẠCH.\n• Ống 2 (Đối chứng): Giữ nguyên màu XANH LAM.'
    }
  },
  lipid: {
    id: 'lipid',
    kicker: 'THÍ NGHIỆM 02 · PHÉP THỬ NHŨ TƯƠNG',
    title: 'Nhận biết Lipid (Chất béo)',
    subtitle: 'Hòa tan dầu ăn trong cồn (ethanol), lắc đều rồi thêm nước cất và lắc lại để quan sát nhũ tương trắng đục.',
    hasLamp: false,
    bottles: ['oil', 'ethanol', 'water'],
    tubes: [
      { id: 'tube1', label: 'Ống nghiệm thử Lipid', short: 'THỬ LIPID' }
    ],
    paper: {
      heading: 'HƯỚNG DẪN THÍ NGHIỆM 02',
      title: 'NHẬN BIẾT LIPID\n(Phép thử nhũ tương)',
      materials: 'Dầu ăn, Cồn (Ethanol 96%), Nước cất, 1 ống nghiệm trên giá.',
      steps: [
        'Bước 1: Click chọn lọ Dầu ăn, giữ chuột trái để rót một lượng dầu vào ống nghiệm.',
        'Bước 2: Click chọn lọ Cồn (Ethanol), giữ chuột trái để rót cồn vào ống nghiệm.',
        'Bước 3: Đặt lọ xuống, giữ chuột trái vào ống nghiệm và DI QUA LẠI để lắc cho dầu tan hết trong cồn.',
        'Bước 4: Chọn lọ Nước cất, rót vào ống nghiệm rồi tiếp tục giữ chuột trái kéo ống nghiệm LẮC ĐỀU.',
        'Bước 5: Quan sát sự hình thành lớp nhũ tương trắng đục.'
      ],
      expect: '• Đúng thứ tự (Dầu → Cồn → Lắc → Nước cất → Lắc): Xuất hiện NHŨ TƯƠNG TRẮNG ĐỤC như sữa.\n• Nếu đổ Nước cất trước Cồn: Dầu nổi tách lớp, không tạo nhũ tương chuẩn.'
    }
  },
  protein: {
    id: 'protein',
    kicker: 'THÍ NGHIỆM 03 · PHÉP THỬ BIURET',
    title: 'Nhận biết Protein (Biuret)',
    subtitle: 'Cho dung dịch lòng trắng trứng tác dụng lần lượt với NaOH 10% và CuSO4 1%, lắc đều để tạo phức màu tím đặc trưng.',
    hasLamp: false,
    bottles: ['eggwhite', 'naoh', 'cuso4'],
    tubes: [
      { id: 'tube1', label: 'Ống nghiệm thử Protein', short: 'THỬ PROTEIN' }
    ],
    paper: {
      heading: 'HƯỚNG DẪN THÍ NGHIỆM 03',
      title: 'NHẬN BIẾT PROTEIN\n(Phép thử Biuret)',
      materials: 'Dung dịch Lòng trắng trứng, NaOH 10%, CuSO4 1%, 1 ống nghiệm.',
      steps: [
        'Bước 1: Click chọn lọ Lòng trắng trứng, giữ chuột trái để rót vào ống nghiệm.',
        'Bước 2: Click chọn lọ NaOH 10%, giữ chuột trái để rót tạo môi trường kiềm.',
        'Bước 3: Click chọn lọ CuSO4 1%, giữ chuột trái để rót tiếp vào ống nghiệm.',
        'Bước 4: Đặt lọ xuống, giữ chuột trái vào ống nghiệm và DI QUA LẠI để lắc đều hỗn hợp.',
        'Bước 5: Quan sát màu sắc phức chất Biuret xuất hiện.'
      ],
      expect: '• Đúng thứ tự (Lòng trắng trứng → NaOH → CuSO4 → Lắc): Dung dịch chuyển màu TÍM ĐẶC TRƯNG.\n• Nếu thiếu NaOH hoặc thiếu lòng trắng trứng sẽ không ra màu tím Biuret.'
    }
  }
};

/* =========================================================
   2. KHỞI TẠO SCENE, CAMERA & HỆ THỐNG GÓC NHÌN ĐA CHIỀU
========================================================= */
const wrap = document.getElementById('labCanvasWrap');
const loadingEl = document.getElementById('labLoading');
const hoverTooltip = document.getElementById('hoverTooltip');
const cameraToast = document.getElementById('cameraToast');
const controlHintsEl = document.getElementById('controlHints');

const FLOOR_Y = -3.2;
const PLAYER_EYE_Y = 2.45;
const PLAYER_DEFAULT_POS = new THREE.Vector3(0, FLOOR_Y, 3.85);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5efee);
scene.fog = new THREE.Fog(0xe5efee, 18, 38);

const camera = new THREE.PerspectiveCamera(45, wrap.clientWidth / wrap.clientHeight, 0.08, 90);
camera.position.set(1.65, 3.75, 7.85);
scene.add(camera); // Cần add camera vào scene để gắn Đôi tay 3D ở góc nhìn thứ nhất

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(wrap.clientWidth, wrap.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
wrap.appendChild(renderer.domElement);

renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

// OrbitControls: Xoay 360° tự do bằng chuột phải + zoom bằng lăn chuột (chuột trái dành cho thao tác thí nghiệm)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.enableZoom = true;
controls.zoomSpeed = 1.1;
controls.minDistance = 1.8;
controls.maxDistance = 13.0;
controls.minPolarAngle = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minAzimuthAngle = -Infinity;
controls.maxAzimuthAngle = Infinity;
controls.mouseButtons = {
  LEFT: null,
  MIDDLE: THREE.MOUSE.DOLLY,
  RIGHT: THREE.MOUSE.ROTATE
};

// Ánh sáng phòng thí nghiệm 360° sáng sủa, chân thực
const hemiLight = new THREE.HemisphereLight(0xf9fdff, 0xcabaa5, 1.08);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffaf0, 1.32);
sunLight.position.set(5.5, 9.2, 6.5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 30;
sunLight.shadow.camera.left = -9;
sunLight.shadow.camera.right = 9;
sunLight.shadow.camera.top = 9;
sunLight.shadow.camera.bottom = -8;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xd9f2ff, 0.52);
fillLight.position.set(-7, 5, 4);
scene.add(fillLight);

const backCeilingLight = new THREE.PointLight(0xffffff, 0.85, 22);
backCeilingLight.position.set(0, 6.8, 4.5);
scene.add(backCeilingLight);

/* =========================================================
   3. TEXTURE THỦ CÔNG (BÀN GỖ, GẠCH TƯỜNG, SÀN LAB, NHÃN LỌ, GIẤY 3D)
========================================================= */
function makeWoodBenchTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, '#d8bc96');
  grad.addColorStop(0.5, '#cfb087');
  grad.addColorStop(1, '#c6a47a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * 512;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(130, 92, 52, 0.11)' : 'rgba(255, 244, 224, 0.08)';
    ctx.lineWidth = 1 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.012 + i * 0.7) * 4.5);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(105, 72, 40, 0.14)';
  ctx.lineWidth = 2;
  [128, 256, 384].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeTileTexture(bgHex, lineColor, step, repX, repY) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2;
  for (let x = 0; x <= 512; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, repY);
  return tex;
}

function makeBottleLabelTexture(shortLabel, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#fcfdfb';
  ctx.fillRect(0, 0, 512, 320);

  const col = '#' + accentHex.toString(16).padStart(6, '0');
  ctx.fillStyle = col;
  ctx.fillRect(0, 0, 512, 42);
  ctx.fillRect(0, 294, 512, 26);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BIOLOGY LAB REAGENT', 256, 28);

  const lines = shortLabel.split('\n');
  ctx.fillStyle = '#122620';
  ctx.font = 'bold 52px sans-serif';
  if (lines.length === 1) {
    ctx.fillText(lines[0], 256, 185);
  } else {
    ctx.fillText(lines[0], 256, 154);
    ctx.fillStyle = '#3d5a51';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(lines[1], 256, 215);
  }

  ctx.strokeStyle = 'rgba(18, 38, 32, 0.2)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 304);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTubeTagTexture(text) {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 360, 96);
  ctx.strokeStyle = '#0f9d6e';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 352, 88);
  ctx.fillStyle = '#122620';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 180, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const paragraphs = text.split('\n');
  let currY = y;
  paragraphs.forEach((para) => {
    const words = para.split(' ');
    let line = '';
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      if (ctx.measureText(testLine).width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currY);
        line = words[n] + ' ';
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currY);
    currY += lineHeight + 6;
  });
  return currY;
}

function makeInstructionPaperTexture(paperData) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1400;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#fdfbf4';
  ctx.fillRect(0, 0, 1024, 1400);

  ctx.strokeStyle = 'rgba(15, 157, 110, 0.08)';
  ctx.lineWidth = 2;
  for (let y = 260; y < 1340; y += 52) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(960, y);
    ctx.stroke();
  }

  ctx.fillStyle = '#0f9d6e';
  ctx.fillRect(54, 54, 916, 14);

  ctx.fillStyle = '#0f9d6e';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(paperData.heading, 64, 118);

  ctx.fillStyle = '#122620';
  ctx.font = 'bold 44px sans-serif';
  let y = wrapCanvasText(ctx, paperData.title, 64, 178, 896, 54);

  y += 10;
  ctx.fillStyle = '#edf7f3';
  ctx.fillRect(60, y - 34, 904, 104);
  ctx.fillStyle = '#0a7a55';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('DỤNG CỤ & HÓA CHẤT:', 82, y);
  ctx.fillStyle = '#243c35';
  ctx.font = '26px sans-serif';
  y = wrapCanvasText(ctx, paperData.materials, 82, y + 38, 860, 34);

  y += 28;
  ctx.fillStyle = '#0a7a55';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('CÁC BƯỚC THỰC HIỆN:', 64, y);
  y += 46;

  ctx.fillStyle = '#1c312b';
  ctx.font = '27px sans-serif';
  paperData.steps.forEach((step) => {
    y = wrapCanvasText(ctx, step, 64, y, 896, 38);
    y += 12;
  });

  y = Math.max(y + 12, 1050);
  ctx.fillStyle = '#fff6e4';
  ctx.fillRect(60, y - 34, 904, 210);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(60, y - 34, 10, 210);

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('HIỆN TƯỢNG ĐẠT CHUẨN:', 88, y + 2);

  ctx.fillStyle = '#3b2c1a';
  ctx.font = '26px sans-serif';
  wrapCanvasText(ctx, paperData.expect, 88, y + 46, 850, 38);

  ctx.fillStyle = '#627c73';
  ctx.font = 'italic 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('(Click lại vào tờ giấy hoặc nhấn ESC để đặt xuống bàn)', 512, 1348);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

/* =========================================================
   4. DỰNG PHÒNG LAB 360° HOÀN CHỈNH (SÀN, 4 TƯỜNG, TRẦN, BÀN TỦ)
========================================================= */
function buildLabEnvironment() {
  const envGroup = new THREE.Group();

  // --- A. BÀN THÍ NGHIỆM CÓ TỦ & CHÂN BÀN ĐẦY ĐỦ ---
  const benchMat = new THREE.MeshStandardMaterial({
    map: makeWoodBenchTexture(),
    roughness: 0.44,
    metalness: 0.04
  });
  const benchTop = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.34, 5.2), benchMat);
  benchTop.position.set(0, -0.17, 0);
  benchTop.castShadow = true;
  benchTop.receiveShadow = true;
  envGroup.add(benchTop);

  // Viền đá tối quanh 4 cạnh mặt bàn
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b3e39, roughness: 0.55 });
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(11.64, 0.08, 0.08), trimMat);
  frontTrim.position.set(0, -0.32, 2.58);
  const backTrim = new THREE.Mesh(new THREE.BoxGeometry(11.64, 0.08, 0.08), trimMat);
  backTrim.position.set(0, -0.32, -2.58);
  envGroup.add(frontTrim, backTrim);

  // Khối tủ bàn thí nghiệm bên dưới (chừa khoảng để chân ở giữa cho nhân vật đứng thoải mái)
  const cabMat = new THREE.MeshStandardMaterial({ color: 0xdce4e2, roughness: 0.55 });
  const drawerFaceMat = new THREE.MeshStandardMaterial({ color: 0xf4f8f7, roughness: 0.45 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0x4b635c, metalness: 0.7, roughness: 0.25 });

  [-4.1, 4.1].forEach((cx) => {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.86, 4.4), cabMat);
    cab.position.set(cx, -1.77, -0.15);
    cab.castShadow = true;
    cab.receiveShadow = true;
    envGroup.add(cab);

    // 3 ngăn kéo mặt trước tủ
    [-0.9, -1.75, -2.6].forEach((dy) => {
      const face = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.68, 0.08), drawerFaceMat);
      face.position.set(cx, dy, 2.07);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.1), handleMat);
      handle.position.set(cx, dy + 0.05, 2.14);
      envGroup.add(face, handle);
    });
  });

  // Tấm chắn lưng tủ giữa bàn
  const kneePanel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.86, 0.22), cabMat);
  kneePanel.position.set(0, -1.77, -1.9);
  kneePanel.receiveShadow = true;
  envGroup.add(kneePanel);

  // Tấm lót chống trượt giữa mặt bàn
  const matPad = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.02, 2.6),
    new THREE.MeshStandardMaterial({ color: 0xdfece8, roughness: 0.8 })
  );
  matPad.position.set(0.35, 0.01, -0.05);
  matPad.receiveShadow = true;
  envGroup.add(matPad);

  // --- B. SÀN NHÀ, 4 BỨC TƯỜNG & TRẦN NHÀ (XOAY 360° KHÔNG BỊ TRỐNG) ---
  const floorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(18.5, 14.5),
    new THREE.MeshStandardMaterial({
      map: makeTileTexture('#e6ecea', 'rgba(130, 152, 146, 0.28)', 128, 8, 6),
      roughness: 0.68
    })
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, FLOOR_Y, 3.3);
  floorMesh.receiveShadow = true;
  envGroup.add(floorMesh);

  const wallMat = new THREE.MeshStandardMaterial({
    map: makeTileTexture('#edf3f2', 'rgba(148, 175, 170, 0.34)', 64, 6, 3),
    roughness: 0.72
  });

  // Tường sau bàn thí nghiệm
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 11.4), wallMat);
  backWall.position.set(0, 2.5, -2.65);
  backWall.receiveShadow = true;
  envGroup.add(backWall);

  // Tường trước (sau lưng người chơi — có cửa kính phòng lab)
  const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 11.4), wallMat);
  frontWall.rotation.y = Math.PI;
  frontWall.position.set(0, 2.5, 9.6);
  envGroup.add(frontWall);

  // Cửa phòng lab ở tường trước
  const doorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 6.2, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x3b534c, roughness: 0.5 })
  );
  doorFrame.position.set(-2.5, -0.1, 9.52);
  const doorLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(2.25, 5.95, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xf4f8f7, roughness: 0.45 })
  );
  doorLeaf.position.set(-2.5, -0.15, 9.48);
  const doorGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 2.4),
    new THREE.MeshPhysicalMaterial({ color: 0xcbe9f5, roughness: 0.1, transparent: true, opacity: 0.7 })
  );
  doorGlass.rotation.y = Math.PI;
  doorGlass.position.set(-2.5, 0.8, 9.4);
  envGroup.add(doorFrame, doorLeaf, doorGlass);

  // Tường trái (có cửa sổ ánh sáng tự nhiên & bảng trắng)
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 11.4), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-8.6, 2.5, 3.3);
  envGroup.add(leftWall);

  const windowFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 3.8, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x3f5750, roughness: 0.5 })
  );
  windowFrame.position.set(-8.52, 2.4, 2.5);
  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 3.4),
    new THREE.MeshBasicMaterial({ color: 0xe6f7ff })
  );
  windowGlass.rotation.y = Math.PI / 2;
  windowGlass.position.set(-8.42, 2.4, 2.5);
  envGroup.add(windowFrame, windowGlass);

  // Tường phải (có tủ đựng dụng cụ sinh học)
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 11.4), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(8.6, 2.5, 3.3);
  envGroup.add(rightWall);

  const sideCabinet = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 6.0, 3.8),
    new THREE.MeshStandardMaterial({ color: 0xd9e3e0, roughness: 0.55 })
  );
  sideCabinet.position.set(8.0, -0.2, 4.2);
  sideCabinet.castShadow = true;
  envGroup.add(sideCabinet);

  // Trần nhà + 2 máng đèn LED sáng
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(18.5, 14.5),
    new THREE.MeshStandardMaterial({ color: 0xf4f8f7, roughness: 0.85 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 8.1, 3.3);
  envGroup.add(ceiling);

  [-2.6, 2.6].forEach((lx) => {
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.08, 1.1),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    led.position.set(lx, 8.04, 1.8);
    envGroup.add(led);
  });

  // --- C. CHI TIẾT TRÊN TƯỜNG SAU BÀN ---
  const backsplash = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.52, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xdbe5e2, roughness: 0.4 })
  );
  backsplash.position.set(0, 0.24, -2.53);
  backsplash.receiveShadow = true;
  envGroup.add(backsplash);

  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.14, 0.7),
    new THREE.MeshStandardMaterial({ color: 0xc9b08e, roughness: 0.5 })
  );
  shelf.position.set(0, 3.6, -2.28);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  envGroup.add(shelf);

  const decorColors = [0x60d394, 0x66c9fa, 0xfbbf24, 0xc084fc];
  [-2.6, -1.7, 1.8, 2.7].forEach((x, idx) => {
    const flask = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.56, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
        transmission: 0.5
      })
    );
    body.position.y = 0.28;
    const liq = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.26, 20),
      new THREE.MeshStandardMaterial({
        color: decorColors[idx],
        roughness: 0.3,
        transparent: true,
        opacity: 0.75
      })
    );
    liq.position.y = 0.13;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 14), body.material);
    neck.position.y = 0.6;
    flask.add(body, liq, neck);
    flask.position.set(x, 3.67, -2.25);
    envGroup.add(flask);
  });

  // Bảng tên phòng thí nghiệm
  const signCanvas = document.createElement('canvas');
  signCanvas.width = 768;
  signCanvas.height = 140;
  const sctx = signCanvas.getContext('2d');
  sctx.fillStyle = '#143129';
  sctx.fillRect(0, 0, 768, 140);
  sctx.strokeStyle = '#52e0a8';
  sctx.lineWidth = 6;
  sctx.strokeRect(8, 8, 752, 124);
  sctx.fillStyle = '#edf7f1';
  sctx.font = 'bold 42px sans-serif';
  sctx.textAlign = 'center';
  sctx.fillText('BIOLOGY WORLD · PHÒNG LAB 3D', 384, 72);
  sctx.fillStyle = '#6ceab5';
  sctx.font = 'bold 22px sans-serif';
  sctx.fillText('THỰC HÀNH NHẬN BIẾT HỢP CHẤT HỮU CƠ TRONG TẾ BÀO', 384, 110);

  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 0.62),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(signCanvas) })
  );
  signMesh.position.set(0, 4.65, -2.6);
  envGroup.add(signMesh);

  scene.add(envGroup);
}
buildLabEnvironment();

/* =========================================================
   5. NHÂN VẬT 3D MẶC ÁO BLOUSE (GÓC NHÌN THỨ 3) & ĐÔI TAY 3D (GÓC NHÌN THỨ NHẤT)
========================================================= */
function createScientistCharacter3D() {
  const root = new THREE.Group();
  root.position.copy(PLAYER_DEFAULT_POS);

  const coatMat = new THREE.MeshStandardMaterial({ color: 0xf7faf9, roughness: 0.62 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0x1e6b54, roughness: 0.7 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x26353a, roughness: 0.78 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1a2224, roughness: 0.65 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1f2226, roughness: 0.8 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0x45c7a1, roughness: 0.45 });

  // Chân trái & chân phải (pivot tại hông y = 2.65 tính từ sàn)
  function createLeg(xOff) {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOff, 2.65, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.95, 8, 14), pantsMat);
    thigh.position.y = -1.2;
    thigh.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.68), shoeMat);
    shoe.position.set(0, -2.53, -0.1);
    shoe.castShadow = true;
    legPivot.add(thigh, shoe);
    return legPivot;
  }
  const leftLeg = createLeg(-0.32);
  const rightLeg = createLeg(0.32);

  // Thân áo blouse trắng + vạt áo mở phía trước lộ áo sơ mi xanh bên trong
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 3.75, 0);

  const innerShirt = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.52, 1.85, 18), shirtMat);
  innerShirt.scale.set(1.12, 1, 0.76);
  innerShirt.castShadow = true;

  // Vỏ áo blouse trắng bao quanh
  const coatBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.68, 2.0, 20, 1, false, 0.25, Math.PI * 2 - 0.5),
    coatMat
  );
  coatBody.rotation.y = Math.PI; // Khoảng hở cổ áo chữ V quay về mặt trước (-Z)
  coatBody.scale.set(1.12, 1, 0.78);
  coatBody.castShadow = true;

  // Vạt dưới áo blouse
  const coatSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.82, 1.35, 20, 1, false, 0.2, Math.PI * 2 - 0.4),
    coatMat
  );
  coatSkirt.rotation.y = Math.PI;
  coatSkirt.position.y = -1.45;
  coatSkirt.scale.set(1.12, 1, 0.78);
  coatSkirt.castShadow = true;

  // Cổ áo bẻ & thẻ tên xanh ngọc trên ngực trái
  const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.08), coatMat);
  collarL.position.set(-0.24, 0.72, -0.45);
  collarL.rotation.set(0.18, 0.2, -0.22);
  const collarR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.08), coatMat);
  collarR.position.set(0.24, 0.72, -0.45);
  collarR.rotation.set(0.18, -0.2, 0.22);

  const badge = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
  );
  badge.position.set(-0.34, 0.35, -0.49);

  // Dải đai nhỏ sau lưng áo blouse
  const backBelt = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.08), coatMat);
  backBelt.position.set(0, -0.48, 0.53);

  torsoGroup.add(innerShirt, coatBody, coatSkirt, collarL, collarR, badge, backBelt);

  // Đầu, cổ, tóc và kính bảo hộ phòng thí nghiệm
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 5.18, 0);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.36, 14), skinMat);
  neck.position.y = -0.34;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 18), skinMat);
  head.scale.set(0.95, 1.06, 0.98);
  head.castShadow = true;

  // Tóc gọn gàng
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.485, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.6),
    hairMat
  );
  hairCap.position.set(0, 0.05, 0.03);
  hairCap.rotation.x = 0.25;
  hairCap.castShadow = true;

  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.32), hairMat);
  hairBack.position.set(0, -0.05, 0.32);

  // Kính bảo hộ trong suốt mặt trước (-Z)
  const goggleFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.22, 0.14),
    new THREE.MeshPhysicalMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.55, roughness: 0.1 })
  );
  goggleFrame.position.set(0, 0.04, -0.44);

  headGroup.add(neck, head, hairCap, hairBack, goggleFrame);

  // Tay trái & tay phải (pivot tại vai y = 4.55)
  function createArm(xOff) {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOff, 4.55, 0);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.72, 8, 12), coatMat);
    upperArm.position.y = -0.42;
    upperArm.castShadow = true;

    const forearmPivot = new THREE.Group();
    forearmPivot.position.set(0, -0.84, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.65, 8, 12), coatMat);
    sleeve.position.y = -0.36;
    sleeve.castShadow = true;

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), gloveMat);
    glove.scale.set(0.9, 1.15, 0.85);
    glove.position.y = -0.78;
    glove.castShadow = true;

    forearmPivot.add(sleeve, glove);
    armPivot.add(upperArm, forearmPivot);
    return { armPivot, forearmPivot };
  }

  const leftArm = createArm(-0.84);
  const rightArm = createArm(0.84);

  root.add(leftLeg, rightLeg, torsoGroup, headGroup, leftArm.armPivot, rightArm.armPivot);
  scene.add(root);

  return { root, leftLeg, rightLeg, leftArm, rightArm, headGroup, torsoGroup };
}

// ĐÔI TAY 3D GẮN VÀO CAMERA CHO GÓC NHÌN THỨ NHẤT (TAY ÁO BLOUSE + GĂNG TAY Y TẾ)
function createFirstPersonHands3D() {
  const handsRoot = new THREE.Group();
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xf7faf9, roughness: 0.6 });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0xe3ece9, roughness: 0.55 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0x3ec49d, roughness: 0.42 });

  function buildSingleHand(side) {
    // side = -1 (trái), +1 (phải)
    const handGroup = new THREE.Group();

    // Ống tay áo blouse trắng
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.115, 0.62, 16), sleeveMat);
    sleeve.rotation.x = Math.PI / 2;
    sleeve.position.set(0, 0, 0.36);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.09, 0.07, 16), cuffMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0, 0, 0.05);

    // Lòng bàn tay đeo găng phòng lab
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.068, 0.17), gloveMat);
    palm.position.set(0, 0, -0.07);

    // 4 ngón tay cong nhẹ tự nhiên
    const fingerGeo = new THREE.CapsuleGeometry(0.017, 0.095, 6, 8);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(fingerGeo, gloveMat);
      f.rotation.x = Math.PI / 2 + 0.25;
      f.position.set((i - 1.5) * 0.036, -0.015, -0.185);
      handGroup.add(f);
    }

    // Ngón cái hướng vào trong
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.08, 6, 8), gloveMat);
    thumb.position.set(-side * 0.085, 0.005, -0.09);
    thumb.rotation.set(Math.PI / 2 + 0.15, 0, side * 0.62);

    handGroup.add(sleeve, cuff, palm, thumb);

    // Đảm bảo đôi tay FP không bao giờ chặn tia click chuột Raycaster
    handGroup.traverse((c) => {
      c.raycast = () => {};
    });

    return handGroup;
  }

  const leftHand = buildSingleHand(-1);
  const rightHand = buildSingleHand(1);

  const leftRest = new THREE.Vector3(-0.46, -0.36, -0.78);
  const rightRest = new THREE.Vector3(0.46, -0.36, -0.78);
  leftHand.position.copy(leftRest);
  rightHand.position.copy(rightRest);

  handsRoot.add(leftHand, rightHand);
  handsRoot.visible = false;
  camera.add(handsRoot);

  return { handsRoot, leftHand, rightHand, leftRest, rightRest };
}

const scientistChar = createScientistCharacter3D();
const fpHands = createFirstPersonHands3D();

/* =========================================================
   6. CÁC HÀM DỰNG DỤNG CỤ 3D TRÊN BÀN THÍ NGHIỆM
========================================================= */
function tagInteractive(obj, meta) {
  obj.userData.interactive = meta;
  obj.traverse((child) => {
    if (child.isMesh) {
      child.userData.interactive = meta;
    }
  });
}

function createInstructionPaper3D(paperData) {
  const group = new THREE.Group();

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.04, 2.02),
    new THREE.MeshStandardMaterial({ color: 0x8d6342, roughness: 0.65 })
  );
  board.castShadow = true;
  board.receiveShadow = true;

  const paperTex = makeInstructionPaperTexture(paperData);
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 1.88),
    new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.82 })
  );
  sheet.rotation.x = -Math.PI / 2;
  sheet.position.y = 0.023;
  sheet.receiveShadow = true;

  const clip = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.05, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xb8c5c2, metalness: 0.75, roughness: 0.25 })
  );
  clip.position.set(0, 0.04, -0.9);

  group.add(board, sheet, clip);

  const restPos = new THREE.Vector3(-3.35, 0.03, 0.55);
  const restQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.22, 0));
  group.position.copy(restPos);
  group.quaternion.copy(restQuat);

  tagInteractive(group, {
    type: 'paper',
    hint: 'Tờ giấy hướng dẫn — Click để cầm lên đọc trực tiếp'
  });

  return { group, restPos, restQuat };
}

function createTubeRack(tubeCount, centerX) {
  const rack = new THREE.Group();
  const width = tubeCount === 2 ? 2.15 : 1.35;
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9c724b, roughness: 0.55 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, 0.85), woodMat);
  base.position.y = 0.06;
  base.castShadow = true;
  base.receiveShadow = true;

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(width, 0.09, 0.72), woodMat);
  topBar.position.y = 1.05;
  topBar.castShadow = true;

  const postGeo = new THREE.CylinderGeometry(0.055, 0.055, 1.05, 14);
  const pL = new THREE.Mesh(postGeo, woodMat);
  pL.position.set(-width / 2 + 0.14, 0.56, 0);
  pL.castShadow = true;
  const pR = new THREE.Mesh(postGeo, woodMat);
  pR.position.set(width / 2 - 0.14, 0.56, 0);
  pR.castShadow = true;

  rack.add(base, topBar, pL, pR);
  rack.position.set(centerX, 0, -0.35);
  return rack;
}

function createTestTube3D(config, homePos) {
  const group = new THREE.Group();
  const R = 0.22;
  const H = 1.95;

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4fcff,
    roughness: 0.07,
    metalness: 0.02,
    transmission: 0.65,
    transparent: true,
    opacity: 0.42,
    ior: 1.48,
    reflectivity: 0.85,
    depthWrite: false
  });

  const bodyCyl = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H - R, 28, 1, true), glassMat);
  bodyCyl.position.y = R + (H - R) / 2;

  const bottomHem = new THREE.Mesh(
    new THREE.SphereGeometry(R, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    glassMat
  );
  bottomHem.position.y = R;

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(R + 0.015, 0.024, 10, 28),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, transparent: true, opacity: 0.72 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = H;

  const tickMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
  for (let i = 1; i <= 4; i++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.01), tickMat);
    tick.position.set(0, 0.35 + i * 0.3, R + 0.004);
    group.add(tick);
  }

  const tagMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.18),
    new THREE.MeshBasicMaterial({ map: makeTubeTagTexture(config.short) })
  );
  tagMesh.position.set(0, 1.62, R + 0.012);

  const activeRing = new THREE.Mesh(
    new THREE.RingGeometry(R + 0.05, R + 0.11, 28),
    new THREE.MeshBasicMaterial({ color: 0x0f9d6e, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  activeRing.rotation.x = -Math.PI / 2;
  activeRing.position.y = 0.03;
  activeRing.visible = false;

  const rIn = R - 0.032;
  const liquidGroup = new THREE.Group();
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff4ff,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide
  });

  const liqBottom = new THREE.Mesh(
    new THREE.SphereGeometry(rIn, 24, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    liquidMat
  );
  liqBottom.position.y = R;

  const liqCylGeo = new THREE.CylinderGeometry(rIn, rIn, 1, 24);
  liqCylGeo.translate(0, 0.5, 0);
  const liqColumn = new THREE.Mesh(liqCylGeo, liquidMat);
  liqColumn.position.y = R;

  const liqTop = new THREE.Mesh(new THREE.CircleGeometry(rIn, 24), liquidMat);
  liqTop.rotation.x = -Math.PI / 2;
  liqTop.position.y = R;

  const oilLayer = new THREE.Mesh(
    new THREE.CylinderGeometry(rIn * 0.99, rIn * 0.99, 0.14, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4c430,
      roughness: 0.18,
      transparent: true,
      opacity: 0.88
    })
  );
  oilLayer.visible = false;

  liquidGroup.add(liqBottom, liqColumn, liqTop, oilLayer);
  liquidGroup.visible = false;

  // Bọt sôi / lắc
  const bubbles = [];
  const bubbleGeo = new THREE.SphereGeometry(0.025, 8, 8);
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 });
  const bubbleGroup = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const b = new THREE.Mesh(bubbleGeo, bubbleMat);
    b.userData = {
      angle: Math.random() * Math.PI * 2,
      rad: Math.random() * (rIn - 0.04),
      speed: 0.7 + Math.random() * 0.9,
      offset: Math.random()
    };
    bubbleGroup.add(b);
    bubbles.push(b);
  }
  bubbleGroup.visible = false;

  // Kết tủa đỏ gạch 3D
  const precipGroup = new THREE.Group();
  const precipGeo = new THREE.DodecahedronGeometry(0.032, 0);
  const precipMat = new THREE.MeshStandardMaterial({ color: 0xa62a17, roughness: 0.85 });
  for (let i = 0; i < 22; i++) {
    const p = new THREE.Mesh(precipGeo, precipMat);
    const ang = (i / 22) * Math.PI * 2 * 3;
    const rad = Math.random() * (rIn - 0.045);
    p.position.set(Math.cos(ang) * rad, R - 0.08 + Math.random() * 0.28, Math.sin(ang) * rad);
    p.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    precipGroup.add(p);
  }
  precipGroup.visible = false;

  // Hơi nước 3D
  const steamGroup = new THREE.Group();
  const steamGeo = new THREE.SphereGeometry(0.08, 10, 10);
  const steamPuffs = [];
  for (let i = 0; i < 8; i++) {
    const puff = new THREE.Mesh(
      steamGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false })
    );
    puff.userData = { phase: i / 8, xOff: (Math.random() - 0.5) * 0.14 };
    steamGroup.add(puff);
    steamPuffs.push(puff);
  }
  steamGroup.visible = false;

  // Kẹp gỗ 3D
  const clampGroup = new THREE.Group();
  const clampMat = new THREE.MeshStandardMaterial({ color: 0xb38252, roughness: 0.65 });
  const arm1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.07, 0.06), clampMat);
  arm1.position.set(0.62, 1.5, 0.18);
  arm1.rotation.y = -0.14;
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.07, 0.06), clampMat);
  arm2.position.set(0.62, 1.5, -0.18);
  arm2.rotation.y = 0.14;
  const springRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.09, 0.018, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x9aa6a4, metalness: 0.8, roughness: 0.2 })
  );
  springRing.position.set(0.42, 1.5, 0);
  springRing.rotation.x = Math.PI / 2;
  clampGroup.add(arm1, arm2, springRing);
  clampGroup.visible = false;

  group.add(bodyCyl, bottomHem, rim, tagMesh, activeRing, liquidGroup, bubbleGroup, precipGroup, steamGroup, clampGroup);
  group.position.copy(homePos);

  const tubeState = {
    id: config.id,
    label: config.label,
    group,
    homePos: homePos.clone(),
    radius: R,
    height: H,
    activeRing,
    liquidGroup,
    liquidMat,
    liqColumn,
    liqTop,
    oilLayer,
    bubbleGroup,
    bubbles,
    precipGroup,
    steamGroup,
    steamPuffs,
    clampGroup,
    volume: 0,
    history: [],
    chemicals: {},
    shakeAmount: 0,
    shakenAfterEthanol: false,
    shakenAfterWater: false,
    heatLevel: 0,
    currentColor: new THREE.Color(0xdff4ff),
    targetColor: new THREE.Color(0xdff4ff),
    targetOpacity: 0.55,
    statusText: 'Ống rỗng',
    oilSeparated: false,
    showPrecipitate: false
  };

  tagInteractive(group, {
    type: 'tube',
    tubeId: config.id,
    hint: `${config.label} — Giữ chuột trái kéo để lắc hoặc hơ đèn cồn`
  });

  return tubeState;
}

function createBottle3D(chemId, homePos) {
  const chem = CHEMICALS[chemId];
  const group = new THREE.Group();

  const bodyR = 0.34;
  const bodyH = 0.92;

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.1,
    metalness: 0.02,
    transmission: 0.55,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(bodyR, bodyR, bodyH, 28), glassMat);
  body.position.y = bodyH / 2;
  body.castShadow = true;

  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.13, bodyR, 0.24, 28), glassMat);
  shoulder.position.y = bodyH + 0.12;

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.24, 24), glassMat);
  neck.position.y = bodyH + 0.34;

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.18, 24),
    new THREE.MeshStandardMaterial({ color: chem.capColor, roughness: 0.38 })
  );
  cap.position.y = bodyH + 0.5;
  cap.castShadow = true;

  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(bodyR - 0.035, bodyR - 0.035, bodyH * 0.78, 24),
    new THREE.MeshPhysicalMaterial({
      color: chem.color,
      roughness: 0.2,
      transparent: true,
      opacity: chem.opacity
    })
  );
  liquid.position.y = (bodyH * 0.78) / 2 + 0.03;

  const labelTex = makeBottleLabelTexture(chem.shortLabel, chem.capColor);
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(bodyR + 0.008, bodyR + 0.008, 0.56, 28, 1, true, -Math.PI * 0.38, Math.PI * 0.76),
    new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.7 })
  );
  label.position.y = 0.48;

  const pad = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.39, 28),
    new THREE.MeshBasicMaterial({ color: chem.capColor, side: THREE.DoubleSide, transparent: true, opacity: 0.38 })
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(homePos.x, 0.025, homePos.z);

  group.add(liquid, body, shoulder, neck, cap, label);
  group.position.copy(homePos);

  tagInteractive(group, {
    type: 'bottle',
    chemId,
    hint: `${chem.name} — ${chem.hint}`
  });

  return {
    chemId,
    chem,
    group,
    cap,
    pad,
    homePos: homePos.clone(),
    spoutLocal: new THREE.Vector3(0, bodyH + 0.48, 0)
  };
}

function createAlcoholLamp3D(pos) {
  const group = new THREE.Group();

  const baseGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.46, 0.56, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4fbff,
      roughness: 0.12,
      transparent: true,
      opacity: 0.52
    })
  );
  baseGlass.position.y = 0.28;
  baseGlass.castShadow = true;

  const alcohol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.41, 0.36, 24),
    new THREE.MeshStandardMaterial({ color: 0xbfe7ff, transparent: true, opacity: 0.55, roughness: 0.2 })
  );
  alcohol.position.y = 0.2;

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.18, 20),
    new THREE.MeshStandardMaterial({ color: 0xd0d7d5, metalness: 0.8, roughness: 0.25 })
  );
  collar.position.y = 0.64;

  const wick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.038, 0.16, 10),
    new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 0.9 })
  );
  wick.position.y = 0.78;

  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.26, 20),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.12 })
  );
  lid.position.set(0, 0.82, 0);

  const flameGroup = new THREE.Group();
  flameGroup.position.set(0, 0.85, 0);

  const outerFlameGeo = new THREE.ConeGeometry(0.13, 0.5, 16);
  outerFlameGeo.translate(0, 0.25, 0);
  const outerFlame = new THREE.Mesh(
    outerFlameGeo,
    new THREE.MeshBasicMaterial({ color: 0xff8c1a, transparent: true, opacity: 0.88 })
  );

  const innerFlameGeo = new THREE.ConeGeometry(0.068, 0.26, 14);
  innerFlameGeo.translate(0, 0.13, 0);
  const innerFlame = new THREE.Mesh(
    innerFlameGeo,
    new THREE.MeshBasicMaterial({ color: 0x4cc9ff, transparent: true, opacity: 0.95 })
  );

  const flameLight = new THREE.PointLight(0xff9b33, 2.2, 5.5);
  flameLight.position.set(0, 0.35, 0);

  flameGroup.add(outerFlame, innerFlame, flameLight);
  flameGroup.visible = false;

  group.add(alcohol, baseGlass, collar, wick, lid, flameGroup);
  group.position.copy(pos);

  tagInteractive(group, {
    type: 'lamp',
    hint: 'Đèn cồn (Đang tắt) — Click để châm lửa'
  });

  return {
    group,
    lid,
    flameGroup,
    outerFlame,
    innerFlame,
    flameLight,
    isLit: false,
    flameWorldPos: new THREE.Vector3(pos.x, pos.y + 1.05, pos.z)
  };
}

// Dòng chất lỏng 3D khi rót
const pourStreamGroup = new THREE.Group();
const pourStreamMat = new THREE.MeshPhysicalMaterial({
  color: 0x38bdf8,
  roughness: 0.15,
  transparent: true,
  opacity: 0.82
});
const pourCylGeo = new THREE.CylinderGeometry(0.026, 0.02, 1, 12);
pourCylGeo.translate(0, -0.5, 0);
const pourStreamMesh = new THREE.Mesh(pourCylGeo, pourStreamMat);
pourStreamGroup.add(pourStreamMesh);
pourStreamGroup.visible = false;
scene.add(pourStreamGroup);

/* =========================================================
   7. QUẢN LÝ GÓC NHÌN ĐA CHIỀU (FP, TP, CẬN CẢNH, TRÊN XUỐNG) & WASD
========================================================= */
const CAMERA_MODES = ['fp', 'tp', 'closeup', 'top'];
const CAMERA_LABELS = {
  fp: 'Góc nhìn thứ nhất (WASD đi lại · Đôi tay 3D)',
  tp: 'Góc nhìn thứ 3 (Nhân vật áo blouse · Xoay 360°)',
  closeup: 'Cận cảnh ống nghiệm (Soi rõ phản ứng · Xoay 360°)',
  top: 'Góc nhìn từ trên xuống (Bao quát mặt bàn)'
};

let cameraMode = 'tp';
let toastTimer = null;

// Vị trí & hướng của người chơi (dùng chung giữa FP và TP)
const playerPos = PLAYER_DEFAULT_POS.clone();
let playerFacingYaw = 0; // 0 = quay mặt về bàn (-Z)
let walkCycle = 0;
let isPlayerWalking = false;

// Góc quay đầu cho Góc nhìn thứ nhất
let fpYaw = 0;
let fpPitch = -0.34;
let fpFov = 50;
let isRightRotatingFP = false;
let lastRightX = 0;
let lastRightY = 0;

// Transition mượt cho các góc nhìn Orbit (TP / Closeup / Top)
let camTransition = {
  active: false,
  targetPos: new THREE.Vector3(),
  targetLook: new THREE.Vector3()
};

// Trạng thái phím WASD / Mũi tên
const keysPressed = {
  forward: false,
  backward: false,
  left: false,
  right: false
};

function showCameraToast(text) {
  if (!cameraToast) return;
  cameraToast.textContent = text;
  cameraToast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    cameraToast.classList.add('hidden');
  }, 2100);
}

function updateControlHints() {
  if (!controlHintsEl) return;
  if (cameraMode === 'fp') {
    controlHintsEl.innerHTML =
      '<span><strong>W A S D / Mũi tên</strong> đi lại quanh phòng</span>' +
      '<span><strong>Chuột phải</strong> quay đầu 360° · <strong>Lăn chuột</strong> zoom mắt</span>' +
      '<span><strong>Click / Giữ chuột trái</strong> cầm giấy, rót lọ, kéo ống</span>' +
      '<span><strong>Phím V / 1–4</strong> đổi góc nhìn</span>';
  } else if (cameraMode === 'tp') {
    controlHintsEl.innerHTML =
      '<span><strong>W A S D / Mũi tên</strong> di chuyển nhân vật</span>' +
      '<span><strong>Chuột phải</strong> xoay 360° quanh nhân vật · <strong>Lăn chuột</strong> zoom</span>' +
      '<span><strong>Click / Giữ chuột trái</strong> thao tác thí nghiệm</span>' +
      '<span><strong>Phím V / 1–4</strong> đổi góc nhìn</span>';
  } else {
    controlHintsEl.innerHTML =
      '<span><strong>Chuột phải</strong> xoay tự do 360° · <strong>Lăn chuột</strong> phóng to/thu nhỏ</span>' +
      '<span><strong>Click trái</strong> chọn giấy / lọ / đèn cồn</span>' +
      '<span><strong>Giữ chuột trái</strong> rót hóa chất hoặc kéo ống nghiệm</span>' +
      '<span><strong>Phím V / 1–4</strong> đổi góc nhìn</span>';
  }
}

function applyCameraMode(mode, { resetPlayer = false, silent = false } = {}) {
  cameraMode = mode;

  if (resetPlayer) {
    playerPos.copy(PLAYER_DEFAULT_POS);
    playerFacingYaw = 0;
    fpYaw = 0;
    fpPitch = -0.34;
    fpFov = 50;
  }

  // Cập nhật nút active trên thanh góc nhìn
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cam === mode);
  });

  if (mode === 'fp') {
    controls.enabled = false;
    camTransition.active = false;
    scientistChar.root.visible = false;
    fpHands.handsRoot.visible = true;
    camera.fov = fpFov;
    camera.updateProjectionMatrix();
  } else {
    controls.enabled = true;
    fpHands.handsRoot.visible = false;
    camera.fov = 45;
    camera.updateProjectionMatrix();

    if (mode === 'tp') {
      scientistChar.root.visible = true;
      controls.minDistance = 2.6;
      controls.maxDistance = 12.5;
      controls.maxPolarAngle = Math.PI * 0.49;

      // Góc nhìn qua vai phải nhân vật hướng vào bàn thí nghiệm
      camTransition.targetPos.set(playerPos.x + 1.55, 3.65, playerPos.z + 3.9);
      camTransition.targetLook.set(playerPos.x, 1.35, playerPos.z - 3.4);
      camTransition.active = true;
    } else if (mode === 'closeup') {
      scientistChar.root.visible = false; // Ẩn nhân vật khi soi cận cảnh để xoay 360° không bị vướng lưng
      controls.minDistance = 1.65;
      controls.maxDistance = 7.5;
      controls.maxPolarAngle = Math.PI * 0.495;

      const t = getActiveTube();
      const focusX = t ? t.homePos.x : 0;
      const focusZ = t ? t.homePos.z : -0.35;
      camTransition.targetPos.set(focusX + 0.55, 1.85, focusZ + 3.15);
      camTransition.targetLook.set(focusX, 1.05, focusZ);
      camTransition.active = true;
    } else if (mode === 'top') {
      scientistChar.root.visible = true;
      controls.minDistance = 3.2;
      controls.maxDistance = 13.5;
      controls.maxPolarAngle = Math.PI * 0.48;

      camTransition.targetPos.set(0, 7.6, 1.8);
      camTransition.targetLook.set(0, 0.15, 0.25);
      camTransition.active = true;
    }
  }

  updateControlHints();
  if (!silent) {
    showCameraToast(CAMERA_LABELS[mode]);
  }
}

function cycleCameraMode() {
  const idx = CAMERA_MODES.indexOf(cameraMode);
  const next = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
  applyCameraMode(next);
}

// Kiểm tra va chạm tường phòng & bàn thí nghiệm để đi lại không bị xuyên vật thể
function resolvePlayerCollision(nextX, nextZ) {
  let x = THREE.MathUtils.clamp(nextX, -7.7, 7.7);
  let z = THREE.MathUtils.clamp(nextZ, -1.85, 8.75);

  // Vùng chiếm chỗ của bàn thí nghiệm (width 11.6, depth 5.2) + bán kính nhân vật 0.72
  const minX = -6.52;
  const maxX = 6.52;
  const minZ = -3.32;
  const maxZ = 3.32;

  if (x > minX && x < maxX && z > minZ && z < maxZ) {
    const distFront = Math.abs(maxZ - z);
    const distLeft = Math.abs(x - minX);
    const distRight = Math.abs(maxX - x);
    const minDist = Math.min(distFront, distLeft, distRight);
    if (minDist === distFront) z = maxZ;
    else if (minDist === distLeft) x = minX;
    else x = maxX;
  }

  return { x, z };
}

/* =========================================================
   8. QUẢN LÝ TRẠNG THÁI THÍ NGHIỆM & PHẢN ỨNG HÓA HỌC
========================================================= */
let currentExpId = 'glucose';
let labStageGroup = new THREE.Group();
scene.add(labStageGroup);

let paperObj = null;
let lampObj = null;
let bottles = [];
let tubes = [];

let isReadingPaper = false;
let selectedBottle = null;
let activeTubeId = 'tube1';
let isPouring = false;
let draggedTube = null;
let lastDragX = 0;
let dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.35);

// Tham chiếu UI HUD
const expKickerEl = document.getElementById('expKicker');
const expTitleEl = document.getElementById('expTitle');
const expSubtitleEl = document.getElementById('expSubtitle');
const tubeStatusListEl = document.getElementById('tubeStatusList');
const resultBadgeEl = document.getElementById('resultBadge');
const resultTextEl = document.getElementById('resultText');
const actionMeterCard = document.getElementById('actionMeterCard');
const meterLabelEl = document.getElementById('meterLabel');
const meterValueEl = document.getElementById('meterValue');
const meterFillEl = document.getElementById('meterFill');
const btnPaper = document.getElementById('btnPaper');
const btnDropBottle = document.getElementById('btnDropBottle');
const btnResetCamera = document.getElementById('btnResetCamera');
const btnResetExp = document.getElementById('btnResetExp');

function showMeter(label, percent, mode = 'pour') {
  actionMeterCard.classList.remove('hidden');
  meterLabelEl.textContent = label;
  const pct = Math.max(0, Math.min(100, Math.round(percent)));
  meterValueEl.textContent = `${pct}%`;
  meterFillEl.style.width = `${pct}%`;
  meterFillEl.className = 'meter-fill' + (mode === 'heat' ? ' heat' : mode === 'shake' ? ' shake' : '');
}

function hideMeter() {
  actionMeterCard.classList.add('hidden');
}

function setResultBanner(level, badgeText, messageHtml) {
  resultBadgeEl.className = `result-badge ${level}`;
  resultBadgeEl.textContent = badgeText;
  resultTextEl.innerHTML = messageHtml;
}

function getActiveTube() {
  return tubes.find((t) => t.id === activeTubeId) || tubes[0];
}

function setActiveTube(tubeId) {
  activeTubeId = tubeId;
  tubes.forEach((t) => {
    t.activeRing.visible = tubes.length > 1 && t.id === activeTubeId;
  });
  renderTubeStatusHUD();
}

function setSelectedBottle(bottle) {
  if (selectedBottle && selectedBottle !== bottle) {
    selectedBottle.cap.visible = true;
  }
  selectedBottle = bottle;
  isPouring = false;
  pourStreamGroup.visible = false;

  if (selectedBottle) {
    selectedBottle.cap.visible = false;
    btnDropBottle.classList.remove('hidden');
  } else {
    btnDropBottle.classList.add('hidden');
    hideMeter();
  }
}

function setReadingPaper(val) {
  isReadingPaper = val;
  if (val) {
    setSelectedBottle(null);
    draggedTube = null;
  }
  btnPaper.classList.toggle('active', val);
  btnPaper.textContent = val ? '📄 Đặt giấy xuống' : '📄 Cầm giấy hướng dẫn';
}

function computeBaseMixColor(tube) {
  const entries = Object.entries(tube.chemicals).filter(([, amt]) => amt > 0.005);
  if (entries.length === 0) return { color: new THREE.Color(0xdff4ff), opacity: 0.35 };

  let r = 0, g = 0, b = 0, op = 0, total = 0;
  entries.forEach(([cid, amt]) => {
    const c = new THREE.Color(CHEMICALS[cid].color);
    r += c.r * amt;
    g += c.g * amt;
    b += c.b * amt;
    op += CHEMICALS[cid].opacity * amt;
    total += amt;
  });

  return {
    color: new THREE.Color(r / total, g / total, b / total),
    opacity: Math.min(0.92, Math.max(0.32, op / total))
  };
}

function evaluateExperiment() {
  if (currentExpId === 'glucose') evaluateGlucose();
  else if (currentExpId === 'lipid') evaluateLipid();
  else if (currentExpId === 'protein') evaluateProtein();
  renderTubeStatusHUD();
}

function evaluateGlucose() {
  const t1 = tubes[0];
  const t2 = tubes[1];

  const evalSingleTube = (tube, isControl) => {
    const hasGlu = (tube.chemicals.glucose || 0) >= 0.08;
    const hasWat = (tube.chemicals.water || 0) >= 0.08;
    const hasBen = (tube.chemicals.benedict || 0) >= 0.08;

    tube.oilSeparated = false;
    tube.showPrecipitate = false;

    if (tube.volume < 0.02) {
      tube.statusText = 'Ống rỗng';
      return { state: 'empty' };
    }

    const base = computeBaseMixColor(tube);
    tube.targetColor.copy(base.color);
    tube.targetOpacity = base.opacity;

    if (hasGlu && hasBen) {
      const h = tube.heatLevel;
      if (h < 0.2) {
        tube.targetColor.setHex(0x1688e8);
        tube.targetOpacity = 0.82;
        tube.statusText = 'Xanh lam (Chưa đun nóng)';
        return { state: 'need_heat' };
      } else if (h < 0.45) {
        tube.targetColor.setHex(0x2fb36d);
        tube.targetOpacity = 0.86;
        tube.statusText = 'Đang chuyển xanh lục…';
        return { state: 'heating' };
      } else if (h < 0.72) {
        tube.targetColor.setHex(0xeb9b23);
        tube.targetOpacity = 0.92;
        tube.statusText = 'Đang chuyển vàng cam…';
        return { state: 'heating' };
      } else {
        tube.targetColor.setHex(0xc63d1e);
        tube.targetOpacity = 0.96;
        tube.showPrecipitate = true;
        tube.statusText = 'Kết tủa ĐỎ GẠCH (Dương tính Glucose)';
        return { state: isControl ? 'control_contaminated' : 'positive' };
      }
    }

    if (hasWat && hasBen && !hasGlu) {
      tube.targetColor.setHex(0x1688e8);
      tube.targetOpacity = 0.82;
      if (tube.heatLevel >= 0.72) {
        tube.statusText = 'Vẫn XANH LAM (Âm tính — Đối chứng chuẩn)';
        return { state: isControl ? 'control_ok' : 'wrong_sample_in_test' };
      }
      tube.statusText = 'Xanh lam (Chưa đun nóng)';
      return { state: 'need_heat' };
    }

    if (hasBen && !hasGlu && !hasWat) {
      tube.statusText = 'Chỉ có thuốc thử Benedict';
      return { state: 'missing_sample' };
    }

    if (tube.heatLevel >= 0.6 && !hasBen) {
      tube.statusText = 'Đang sôi nhưng KHÔNG đổi màu (Thiếu Benedict)';
      return { state: 'missing_benedict' };
    }

    tube.statusText = 'Chưa thêm thuốc thử Benedict';
    return { state: 'incomplete' };
  };

  const r1 = evalSingleTube(t1, false);
  const r2 = evalSingleTube(t2, true);

  if (r1.state === 'positive' && r2.state === 'control_ok') {
    setResultBanner(
      'success',
      'THÀNH CÔNG · ĐẠT CHUẨN',
      '<strong>Ống 1</strong> xuất hiện <strong>kết tủa đỏ gạch (Cu₂O)</strong> chứng tỏ có đường khử Glucose; <strong>Ống 2 (đối chứng)</strong> giữ nguyên màu xanh lam!'
    );
  } else if (r2.state === 'control_contaminated') {
    setResultBanner(
      'error',
      'SAI MẪU ĐỐI CHỨNG',
      'Bạn đã đổ nhầm <strong>Glucose</strong> vào <strong>Ống 2 (Đối chứng)</strong> nên ống đối chứng cũng bị đỏ gạch. Hãy bấm <b>Làm lại thí nghiệm</b>!'
    );
  } else if (r1.state === 'wrong_sample_in_test') {
    setResultBanner(
      'error',
      'SAI MẪU THỬ',
      'Bạn đã đổ <strong>Nước cất</strong> vào <strong>Ống 1 (Mẫu thử)</strong> thay vì Glucose nên không có phản ứng đỏ gạch.'
    );
  } else if (r1.state === 'missing_benedict' || r2.state === 'missing_benedict') {
    setResultBanner(
      'error',
      'THIẾU THUỐC THỬ',
      'Dung dịch đã sôi nhưng <strong>không đổi màu</strong> vì chưa cho <strong>Thuốc thử Benedict</strong>.'
    );
  } else if (r1.state === 'positive' && r2.state !== 'control_ok') {
    setResultBanner(
      'warning',
      'MẪU THỬ ĐẠT · CÒN ỐNG ĐỐI CHỨNG',
      'Ống 1 đã tạo <strong>kết tủa đỏ gạch</strong>! Hãy làm nốt <strong>Ống 2 (Nước cất + Benedict + Đun nóng)</strong> để hoàn tất so sánh đối chứng.'
    );
  } else if (r1.state === 'need_heat' || r2.state === 'need_heat') {
    setResultBanner(
      'warning',
      'CẦN ĐUN NÓNG',
      'Đã có thuốc thử Benedict (màu xanh lam). Hãy <strong>click bật Đèn cồn</strong> rồi <strong>giữ chuột trái kéo ống nghiệm hơ trên ngọn lửa</strong>!'
    );
  } else if (r1.state === 'heating' || r2.state === 'heating') {
    setResultBanner(
      'warning',
      'ĐANG PHẢN ỨNG…',
      'Tiếp tục giữ ống nghiệm trên ngọn lửa đèn cồn để phản ứng hoàn tất!'
    );
  } else {
    setResultBanner(
      'neutral',
      'ĐANG THỰC HÀNH',
      'Rót <strong>Glucose</strong> vào Ống 1, <strong>Nước cất</strong> vào Ống 2, thêm <strong>Benedict</strong> vào cả 2 ống rồi đun nóng trên đèn cồn.'
    );
  }
}

function evaluateLipid() {
  const tube = tubes[0];
  tube.showPrecipitate = false;

  if (tube.volume < 0.02) {
    tube.oilSeparated = false;
    tube.statusText = 'Ống rỗng';
    setResultBanner(
      'neutral',
      'SẴN SÀNG',
      'Click vào <strong>Tờ giấy hướng dẫn</strong> để xem thứ tự chuẩn: Dầu ăn → Cồn (Ethanol) → Lắc → Nước cất → Lắc.'
    );
    return;
  }

  const hasOil = (tube.chemicals.oil || 0) >= 0.07;
  const hasEthanol = (tube.chemicals.ethanol || 0) >= 0.08;
  const hasWater = (tube.chemicals.water || 0) >= 0.08;
  const ethIdx = tube.history.indexOf('ethanol');
  const watIdx = tube.history.indexOf('water');

  if (hasOil && hasWater && (!hasEthanol || watIdx < ethIdx)) {
    tube.targetColor.setHex(0xdff4ff);
    tube.targetOpacity = 0.36;
    tube.oilSeparated = true;
    tube.statusText = 'Tách 2 lớp (Dầu nổi trên nước — Sai thứ tự)';
    setResultBanner(
      'error',
      'SAI THỨ TỰ / KHÔNG TẠO NHŨ TƯƠNG',
      'Dầu ăn <strong>không tan trong nước</strong> nên bị tách lớp nổi lên trên! Bạn cần hòa tan dầu ăn vào <strong>Cồn (Ethanol)</strong> và lắc trước khi thêm Nước cất. Hãy bấm <b>Làm lại</b>.'
    );
    return;
  }

  if (!hasOil && (hasEthanol || hasWater)) {
    tube.oilSeparated = false;
    tube.targetColor.setHex(0xe8f6ff);
    tube.targetOpacity = 0.28;
    tube.statusText = 'Dung dịch trong suốt (Không có Lipid)';
    if (hasEthanol && hasWater && tube.shakeAmount > 0.5) {
      setResultBanner(
        'error',
        'KHÔNG CÓ PHẢN ỨNG',
        'Dung dịch vẫn <strong>trong suốt</strong>, không tạo nhũ tương trắng đục vì thiếu mẫu <strong>Dầu ăn (Lipid)</strong>.'
      );
    } else {
      setResultBanner('warning', 'THIẾU MẪU LIPID', 'Bạn chưa cho <strong>Dầu ăn</strong> vào ống nghiệm.');
    }
    return;
  }

  if (hasOil && hasEthanol && !hasWater) {
    if (tube.shakenAfterEthanol) {
      tube.oilSeparated = false;
      tube.targetColor.setHex(0xf7ebc1);
      tube.targetOpacity = 0.48;
      tube.statusText = 'Dầu đã tan hoàn toàn trong cồn';
      setResultBanner(
        'warning',
        'ĐÚNG BƯỚC · THÊM NƯỚC CẤT',
        'Dầu ăn đã hòa tan trong Ethanol! Tiếp theo hãy rót <strong>Nước cất</strong> vào ống nghiệm rồi <strong>lắc lại</strong>.'
      );
    } else {
      tube.oilSeparated = true;
      tube.targetColor.setHex(0xeef6ff);
      tube.targetOpacity = 0.34;
      tube.statusText = 'Chưa lắc để hòa tan dầu trong cồn';
      setResultBanner(
        'warning',
        'CẦN LẮC ỐNG NGHIỆM',
        'Hãy đặt lọ xuống, <strong>giữ chuột trái vào ống nghiệm và di qua lại</strong> để lắc cho dầu tan hết trong cồn.'
      );
    }
    return;
  }

  if (hasOil && hasEthanol && hasWater && ethIdx < watIdx) {
    if (tube.shakenAfterWater) {
      tube.oilSeparated = false;
      tube.targetColor.setHex(0xf8faf9);
      tube.targetOpacity = 0.96;
      tube.statusText = 'NHŨ TƯƠNG TRẮNG ĐỤC (Dương tính Lipid)';
      setResultBanner(
        'success',
        'THÀNH CÔNG · DƯƠNG TÍNH LIPID',
        'Xuất hiện <strong>nhũ tương trắng đục như sữa</strong>! Khi gặp nước, lipid kết tụ lại thành hàng triệu giọt siêu nhỏ lơ lửng gây tán xạ ánh sáng trắng.'
      );
    } else {
      tube.oilSeparated = false;
      tube.targetColor.setHex(0xf2f4ec);
      tube.targetOpacity = 0.72;
      tube.statusText = 'Bắt đầu đục nhẹ — Hãy lắc đều ống nghiệm';
      setResultBanner(
        'warning',
        'CẦN LẮC ĐỀU',
        'Giữ chuột trái vào ống nghiệm và <strong>di chuột qua lại</strong> để tạo nhũ tương trắng đục rõ rệt!'
      );
    }
    return;
  }

  tube.oilSeparated = false;
  tube.targetColor.setHex(0xf4c430);
  tube.targetOpacity = 0.86;
  tube.statusText = 'Mới có dầu ăn (vàng óng)';
  setResultBanner('neutral', 'TIẾP TỤC', 'Đã rót Dầu ăn. Bước tiếp theo hãy rót <strong>Cồn (Ethanol)</strong> rồi lắc đều.');
}

function evaluateProtein() {
  const tube = tubes[0];
  tube.oilSeparated = false;
  tube.showPrecipitate = false;

  if (tube.volume < 0.02) {
    tube.statusText = 'Ống rỗng';
    setResultBanner(
      'neutral',
      'SẴN SÀNG',
      'Click <strong>Tờ giấy hướng dẫn</strong> để xem thứ tự chuẩn: Lòng trắng trứng → NaOH 10% → CuSO4 1% → Lắc đều.'
    );
    return;
  }

  const hasEgg = (tube.chemicals.eggwhite || 0) >= 0.08;
  const hasNaoh = (tube.chemicals.naoh || 0) >= 0.07;
  const hasCuso4 = (tube.chemicals.cuso4 || 0) >= 0.06;
  const naohIdx = tube.history.indexOf('naoh');
  const cuIdx = tube.history.indexOf('cuso4');

  if (hasEgg && hasNaoh && hasCuso4) {
    if (cuIdx < naohIdx) {
      tube.targetColor.setHex(0x6d98c4);
      tube.targetOpacity = 0.78;
      tube.statusText = 'Xanh đục bất thường (Sai thứ tự NaOH / CuSO4)';
      setResultBanner(
        'error',
        'SAI THỨ TỰ HÓA CHẤT',
        'Bạn đã đổ <strong>CuSO₄ trước NaOH</strong> làm protein bị biến tính vón cục nhẹ với ion đồng trước khi có môi trường kiềm. Hãy bấm <b>Làm lại</b> và cho <strong>NaOH trước CuSO₄</strong>!'
      );
      return;
    }

    if (tube.shakeAmount >= 0.65) {
      tube.targetColor.setHex(0x8b46d9);
      tube.targetOpacity = 0.92;
      tube.statusText = 'Màu TÍM ĐẶC TRƯNG (Dương tính Protein)';
      setResultBanner(
        'success',
        'THÀNH CÔNG · DƯƠNG TÍNH PROTEIN',
        'Phản ứng Biuret hoàn tất! Liên kết peptide trong lòng trắng trứng tạo phức chất với ion Cu²⁺ trong môi trường kiềm cho <strong>màu tím đặc trưng</strong>.'
      );
    } else {
      tube.targetColor.setHex(0x5c7bd6);
      tube.targetOpacity = 0.82;
      tube.statusText = 'Xanh tím nhẹ — Hãy lắc đều ống nghiệm';
      setResultBanner(
        'warning',
        'CẦN LẮC ỐNG NGHIỆM',
        'Đã đủ Lòng trắng trứng + NaOH + CuSO₄. Hãy đặt lọ xuống, <strong>giữ chuột trái vào ống nghiệm và di qua lại</strong> để lắc cho lên màu tím Biuret!'
      );
    }
    return;
  }

  if (!hasEgg && hasNaoh && hasCuso4) {
    tube.targetColor.setHex(0x2892e6);
    tube.targetOpacity = 0.9;
    tube.statusText = 'Kết tủa xanh lam Cu(OH)2 (Thiếu Protein)';
    setResultBanner(
      'error',
      'KHÔNG CÓ PROTEIN',
      'NaOH tác dụng với CuSO₄ chỉ tạo kết tủa <strong>xanh lam Cu(OH)₂</strong>, không có màu tím vì thiếu mẫu <strong>Lòng trắng trứng</strong>.'
    );
    return;
  }

  if (hasEgg && hasCuso4 && !hasNaoh) {
    tube.targetColor.setHex(0x7cc0eb);
    tube.targetOpacity = 0.72;
    tube.statusText = 'Xanh lam nhạt (Thiếu môi trường kiềm NaOH)';
    setResultBanner(
      'error',
      'SAI THỨ TỰ / THIẾU NaOH',
      'Không lên màu tím Biuret vì thiếu <strong>môi trường kiềm (NaOH)</strong> trước khi nhỏ CuSO₄. Hãy bấm <b>Làm lại</b> và cho NaOH trước!'
    );
    return;
  }

  if (hasEgg && hasNaoh && !hasCuso4) {
    tube.targetColor.setHex(0xf2edd6);
    tube.targetOpacity = 0.56;
    tube.statusText = 'Đã kiềm hóa mẫu protein — Chờ thêm CuSO4';
    setResultBanner(
      'neutral',
      'TIẾP TỤC',
      'Đã có Lòng trắng trứng và NaOH 10%. Bước tiếp theo hãy rót <strong>CuSO₄ 1%</strong> vào ống nghiệm.'
    );
    return;
  }

  const base = computeBaseMixColor(tube);
  tube.targetColor.copy(base.color);
  tube.targetOpacity = base.opacity;
  tube.statusText = hasEgg ? 'Đã có lòng trắng trứng' : 'Đang chuẩn bị hóa chất';
  setResultBanner(
    'neutral',
    'TIẾP TỤC',
    hasEgg
      ? 'Đã có Lòng trắng trứng. Tiếp theo hãy rót <strong>NaOH 10%</strong> rồi đến <strong>CuSO₄ 1%</strong>.'
      : 'Hãy rót <strong>Lòng trắng trứng</strong> vào ống nghiệm trước.'
  );
}

function renderTubeStatusHUD() {
  tubeStatusListEl.innerHTML = '';
  tubes.forEach((tube) => {
    const div = document.createElement('div');
    div.className = 'tube-pill' + (tube.id === activeTubeId ? ' active-tube' : '');
    const hexColor = '#' + tube.targetColor.getHexString();
    const chemNames = tube.history
      .map((cid) => CHEMICALS[cid].name.split(' ')[0] + (cid === 'eggwhite' ? ' trứng' : cid === 'water' ? ' cất' : cid === 'oil' ? ' ăn' : ''))
      .join(' + ');
    const pct = Math.round(tube.volume * 100);

    div.innerHTML = `
      <div class="tube-pill-top">
        <strong>${tube.label}</strong>
        <span class="tube-swatch">
          <i class="swatch-dot" style="background:${tube.volume > 0.01 ? hexColor : '#ffffff'}"></i>
          ${pct}%
        </span>
      </div>
      <div class="tube-contents">${tube.volume > 0.01 ? `${chemNames || 'Hỗn hợp'} · ${tube.statusText}` : 'Ống nghiệm đang rỗng'}</div>
    `;
    div.addEventListener('click', () => {
      setActiveTube(tube.id);
      if (cameraMode === 'closeup') {
        applyCameraMode('closeup', { silent: true });
      }
    });
    tubeStatusListEl.appendChild(div);
  });
}

/* =========================================================
   9. DỰNG LẠI BÀN LÀM VIỆC THEO BÀI THÍ NGHIỆM ĐƯỢC CHỌN
========================================================= */
function clearGroup(grp) {
  while (grp.children.length > 0) {
    grp.remove(grp.children[0]);
  }
}

function loadExperiment(expId) {
  currentExpId = expId;
  const cfg = EXPERIMENTS[expId];

  isReadingPaper = false;
  selectedBottle = null;
  isPouring = false;
  draggedTube = null;
  pourStreamGroup.visible = false;
  hideMeter();
  btnDropBottle.classList.add('hidden');
  btnPaper.classList.remove('active');
  btnPaper.textContent = '📄 Cầm giấy hướng dẫn';

  clearGroup(labStageGroup);
  bottles = [];
  tubes = [];
  lampObj = null;

  expKickerEl.textContent = cfg.kicker;
  expTitleEl.textContent = cfg.title;
  expSubtitleEl.textContent = cfg.subtitle;

  document.querySelectorAll('.exp-tab').forEach((btn) => {
    const isMatch = btn.dataset.exp === expId;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  paperObj = createInstructionPaper3D(cfg.paper);
  labStageGroup.add(paperObj.group);

  const rackCenterX = cfg.hasLamp ? -0.35 : 0.1;
  const rack = createTubeRack(cfg.tubes.length, rackCenterX);
  labStageGroup.add(rack);

  cfg.tubes.forEach((tCfg, idx) => {
    const offsetX = cfg.tubes.length === 2 ? (idx === 0 ? -0.46 : 0.46) : 0;
    const homePos = new THREE.Vector3(rackCenterX + offsetX, 0.13, -0.35);
    const tube = createTestTube3D(tCfg, homePos);
    tubes.push(tube);
    labStageGroup.add(tube.group);
  });

  setActiveTube(tubes[0].id);

  if (cfg.hasLamp) {
    lampObj = createAlcoholLamp3D(new THREE.Vector3(1.85, 0, -0.35));
    labStageGroup.add(lampObj.group);
  }

  const bottlePositions = [
    new THREE.Vector3(0.45, 0, 1.32),
    new THREE.Vector3(1.65, 0, 1.32),
    new THREE.Vector3(2.85, 0, 1.32)
  ];
  cfg.bottles.forEach((chemId, idx) => {
    const b = createBottle3D(chemId, bottlePositions[idx]);
    bottles.push(b);
    labStageGroup.add(b.pad, b.group);
  });

  evaluateExperiment();
  if (cameraMode === 'closeup') {
    applyCameraMode('closeup', { silent: true });
  }
  if (loadingEl) loadingEl.classList.add('hidden');
}

/* =========================================================
   10. TƯƠNG TÁC CHUỘT (TRÁI: THÍ NGHIỆM · PHẢI: XOAY 360°) & BÀN PHÍM
========================================================= */
const raycaster = new THREE.Raycaster();
const mouseNDC = new THREE.Vector2();

function updateMouseNDC(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  mouseNDC.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouseNDC.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function hitTestInteractive() {
  raycaster.setFromCamera(mouseNDC, camera);
  const hits = raycaster.intersectObjects(labStageGroup.children, true);
  for (const h of hits) {
    if (h.object.userData && h.object.userData.interactive) {
      return h.object.userData.interactive;
    }
  }
  return null;
}

renderer.domElement.addEventListener('pointermove', (e) => {
  updateMouseNDC(e);

  // Xoay đầu 360° ở Góc nhìn thứ nhất bằng chuột phải
  if (isRightRotatingFP && cameraMode === 'fp') {
    const dx = e.clientX - lastRightX;
    const dy = e.clientY - lastRightY;
    lastRightX = e.clientX;
    lastRightY = e.clientY;

    fpYaw -= dx * 0.0048;
    fpPitch = THREE.MathUtils.clamp(fpPitch - dy * 0.0042, -1.22, 1.1);
    hoverTooltip.classList.add('hidden');
    return;
  }

  // Kéo ống nghiệm để lắc hoặc hơ trên đèn cồn (hỗ trợ kéo chuẩn ở mọi góc xoay 360°)
  if (draggedTube) {
    hoverTooltip.classList.add('hidden');
    raycaster.setFromCamera(mouseNDC, camera);
    const hitPoint = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(dragPlane, hitPoint)) {
      const targetX = THREE.MathUtils.clamp(hitPoint.x, -2.5, 3.0);
      const targetY = cameraMode === 'top' ? 1.15 : THREE.MathUtils.clamp(hitPoint.y - 0.85, 0.45, 2.7);
      const targetZ = cameraMode === 'top' ? THREE.MathUtils.clamp(hitPoint.z, -1.6, 1.4) : -0.35;
      const dx = targetX - lastDragX;
      lastDragX = targetX;

      draggedTube.group.position.x = THREE.MathUtils.lerp(draggedTube.group.position.x, targetX, 0.35);
      draggedTube.group.position.y = THREE.MathUtils.lerp(draggedTube.group.position.y, targetY, 0.35);
      draggedTube.group.position.z = THREE.MathUtils.lerp(draggedTube.group.position.z, targetZ, 0.3);
      draggedTube.group.rotation.z = THREE.MathUtils.clamp(-dx * 2.4, -0.55, 0.55);

      if (Math.abs(dx) > 0.035 && draggedTube.volume > 0.05) {
        const prevShake = draggedTube.shakeAmount;
        draggedTube.shakeAmount = Math.min(1, draggedTube.shakeAmount + Math.abs(dx) * 0.16);

        if (currentExpId === 'lipid') {
          const hasOil = (draggedTube.chemicals.oil || 0) >= 0.07;
          const hasEth = (draggedTube.chemicals.ethanol || 0) >= 0.08;
          const hasWat = (draggedTube.chemicals.water || 0) >= 0.08;
          if (hasOil && hasEth && !hasWat && draggedTube.shakeAmount >= 0.55) {
            draggedTube.shakenAfterEthanol = true;
          }
          if (hasOil && hasEth && hasWat && draggedTube.shakeAmount >= 0.75) {
            draggedTube.shakenAfterWater = true;
          }
        }

        showMeter('Đang lắc ống nghiệm…', draggedTube.shakeAmount * 100, 'shake');
        if (Math.floor(prevShake * 10) !== Math.floor(draggedTube.shakeAmount * 10)) {
          evaluateExperiment();
        }
      }
    }
    return;
  }

  if (isReadingPaper || isPouring) {
    hoverTooltip.classList.add('hidden');
    return;
  }

  const meta = hitTestInteractive();
  if (meta) {
    renderer.domElement.style.cursor = 'pointer';
    let text = meta.hint;
    if (meta.type === 'lamp' && lampObj) {
      text = lampObj.isLit
        ? 'Đèn cồn (Đang cháy) — Click để tắt lửa · Kéo ống nghiệm tới để đun nóng'
        : 'Đèn cồn (Đang tắt) — Click để châm lửa';
    } else if (meta.type === 'bottle' && selectedBottle && selectedBottle.chemId === meta.chemId) {
      text = `${selectedBottle.chem.name} — Giữ chuột trái để rót vào ${getActiveTube().label}`;
    } else if (meta.type === 'tube' && selectedBottle) {
      text =
        meta.tubeId === activeTubeId
          ? `Giữ chuột trái để rót ${selectedBottle.chem.name} vào đây`
          : `Click để chuyển lọ sang ${tubes.find((t) => t.id === meta.tubeId)?.label}`;
    }
    hoverTooltip.textContent = text;
    hoverTooltip.style.left = `${e.clientX}px`;
    hoverTooltip.style.top = `${e.clientY}px`;
    hoverTooltip.classList.remove('hidden');
  } else {
    renderer.domElement.style.cursor = selectedBottle ? 'crosshair' : 'default';
    hoverTooltip.classList.add('hidden');
  }
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  // Chuột phải: hủy transition OrbitControls hoặc bắt đầu xoay đầu trong Góc nhìn thứ nhất
  if (e.button === 2) {
    camTransition.active = false;
    if (cameraMode === 'fp') {
      isRightRotatingFP = true;
      lastRightX = e.clientX;
      lastRightY = e.clientY;
    }
    return;
  }

  if (e.button !== 0) return;

  updateMouseNDC(e);
  const meta = hitTestInteractive();

  if (isReadingPaper) {
    setReadingPaper(false);
    return;
  }

  if (meta && meta.type === 'paper') {
    setReadingPaper(true);
    return;
  }

  if (meta && meta.type === 'lamp' && lampObj) {
    setSelectedBottle(null);
    lampObj.isLit = !lampObj.isLit;
    lampObj.flameGroup.visible = lampObj.isLit;
    evaluateExperiment();
    return;
  }

  if (meta && meta.type === 'bottle') {
    const clickedBottle = bottles.find((b) => b.chemId === meta.chemId);
    if (!clickedBottle) return;

    if (selectedBottle !== clickedBottle) {
      setSelectedBottle(clickedBottle);
      return;
    } else {
      isPouring = true;
      return;
    }
  }

  if (selectedBottle) {
    if (meta && meta.type === 'tube' && meta.tubeId !== activeTubeId) {
      setActiveTube(meta.tubeId);
      return;
    }
    isPouring = true;
    return;
  }

  if (meta && meta.type === 'tube') {
    const tube = tubes.find((t) => t.id === meta.tubeId);
    if (tube) {
      setActiveTube(tube.id);
      draggedTube = tube;
      draggedTube.clampGroup.visible = true;
      lastDragX = tube.group.position.x;

      // Dựng mặt phẳng kéo thích ứng theo góc máy hiện tại
      if (cameraMode === 'top') {
        dragPlane.set(new THREE.Vector3(0, 1, 0), -1.15);
      } else {
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        if (Math.abs(camDir.z) < 0.35) {
          camDir.y = 0;
          camDir.normalize();
          dragPlane.setFromNormalAndCoplanarPoint(camDir, tube.homePos);
        } else {
          dragPlane.set(new THREE.Vector3(0, 0, 1), 0.35);
        }
      }
    }
  }
});

renderer.domElement.addEventListener(
  'wheel',
  (e) => {
    camTransition.active = false;
    // Ở Góc nhìn thứ nhất, lăn chuột giúp phóng to / thu nhỏ tầm mắt (FOV zoom)
    if (cameraMode === 'fp') {
      e.preventDefault();
      fpFov = THREE.MathUtils.clamp(fpFov + Math.sign(e.deltaY) * 3.0, 26, 66);
      camera.fov = fpFov;
      camera.updateProjectionMatrix();
    }
  },
  { passive: false }
);

window.addEventListener('pointerup', (e) => {
  if (e.button === 2) {
    isRightRotatingFP = false;
    return;
  }
  if (e.button !== 0) return;

  if (isPouring) {
    isPouring = false;
    pourStreamGroup.visible = false;
    hideMeter();
    evaluateExperiment();
  }

  if (draggedTube) {
    draggedTube.clampGroup.visible = false;
    draggedTube = null;
    hideMeter();
    evaluateExperiment();
  }
});

// Phím tắt bàn phím: WASD / Mũi tên đi lại · V đổi góc · 1/2/3/4 chọn trực tiếp góc máy · ESC đặt đồ
window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

  const code = e.code;
  if (code === 'KeyW' || code === 'ArrowUp') {
    keysPressed.forward = true;
    if (code === 'ArrowUp') e.preventDefault();
  } else if (code === 'KeyS' || code === 'ArrowDown') {
    keysPressed.backward = true;
    if (code === 'ArrowDown') e.preventDefault();
  } else if (code === 'KeyA' || code === 'ArrowLeft') {
    keysPressed.left = true;
    if (code === 'ArrowLeft') e.preventDefault();
  } else if (code === 'KeyD' || code === 'ArrowRight') {
    keysPressed.right = true;
    if (code === 'ArrowRight') e.preventDefault();
  } else if (code === 'KeyV' && !e.repeat) {
    cycleCameraMode();
  } else if (code === 'Digit1' && !e.repeat) {
    applyCameraMode('fp');
  } else if (code === 'Digit2' && !e.repeat) {
    applyCameraMode('tp');
  } else if (code === 'Digit3' && !e.repeat) {
    applyCameraMode('closeup');
  } else if (code === 'Digit4' && !e.repeat) {
    applyCameraMode('top');
  } else if (code === 'Escape') {
    if (isReadingPaper) setReadingPaper(false);
    else if (selectedBottle) setSelectedBottle(null);
  }
});

window.addEventListener('keyup', (e) => {
  const code = e.code;
  if (code === 'KeyW' || code === 'ArrowUp') keysPressed.forward = false;
  else if (code === 'KeyS' || code === 'ArrowDown') keysPressed.backward = false;
  else if (code === 'KeyA' || code === 'ArrowLeft') keysPressed.left = false;
  else if (code === 'KeyD' || code === 'ArrowRight') keysPressed.right = false;
});

window.addEventListener('blur', () => {
  keysPressed.forward = keysPressed.backward = keysPressed.left = keysPressed.right = false;
  isRightRotatingFP = false;
});

/* =========================================================
   11. SỰ KIỆN NÚT GIAO DIỆN
========================================================= */
document.querySelectorAll('.exp-tab').forEach((btn) => {
  btn.addEventListener('click', () => loadExperiment(btn.dataset.exp));
});

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyCameraMode(btn.dataset.cam));
});

document.getElementById('camBtnCycle')?.addEventListener('click', cycleCameraMode);

btnPaper.addEventListener('click', () => setReadingPaper(!isReadingPaper));
btnDropBottle.addEventListener('click', () => setSelectedBottle(null));

btnResetCamera.addEventListener('click', () => {
  applyCameraMode(cameraMode, { resetPlayer: true, silent: true });
  showCameraToast('Đã đưa góc nhìn về vị trí chuẩn');
});

btnResetExp.addEventListener('click', () => loadExperiment(currentExpId));

window.addEventListener('resize', () => {
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  if (!w || !h) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
});

/* =========================================================
   12. VÒNG LẶP ANIMATION 60FPS (DI CHUYỂN, NHÂN VẬT, ĐÔI TAY 3D, PHẢN ỨNG)
========================================================= */
const clock = new THREE.Clock();
const tmpVec = new THREE.Vector3();
const camForward = new THREE.Vector3();
const camRight = new THREE.Vector3();
const moveVec = new THREE.Vector3();
const fpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const paperTiltQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));

function updatePlayerMovement(delta) {
  isPlayerWalking = false;
  if (cameraMode !== 'fp' && cameraMode !== 'tp') return;

  const inputZ = (keysPressed.forward ? 1 : 0) - (keysPressed.backward ? 1 : 0);
  const inputX = (keysPressed.right ? 1 : 0) - (keysPressed.left ? 1 : 0);

  if (inputX === 0 && inputZ === 0) return;

  // Tính hướng đi theo phương ngang hiện tại của camera
  camera.getWorldDirection(camForward);
  camForward.y = 0;
  if (camForward.lengthSq() < 0.0001) camForward.set(0, 0, -1);
  camForward.normalize();

  camRight.crossVectors(camForward, THREE.Object3D.DEFAULT_UP).normalize();
  moveVec.set(0, 0, 0).addScaledVector(camForward, inputZ).addScaledVector(camRight, inputX).normalize();

  const walkSpeed = 4.2;
  const prevX = playerPos.x;
  const prevZ = playerPos.z;
  const next = resolvePlayerCollision(
    playerPos.x + moveVec.x * walkSpeed * delta,
    playerPos.z + moveVec.z * walkSpeed * delta
  );

  const actualDx = next.x - prevX;
  const actualDz = next.z - prevZ;
  playerPos.x = next.x;
  playerPos.z = next.z;

  if (Math.hypot(actualDx, actualDz) > 0.001) {
    isPlayerWalking = true;
    walkCycle += delta * 9.5;
    camTransition.active = false;

    // Quay thân nhân vật theo hướng di chuyển (mặt trước của nhân vật hướng -Z nên dùng atan2(-dx, -dz))
    const targetYaw = Math.atan2(-moveVec.x, -moveVec.z);
    let diff = targetYaw - playerFacingYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    playerFacingYaw += diff * Math.min(1, delta * 10);

    // Trong Góc nhìn thứ 3, camera trượt theo nhân vật mượt mà
    if (cameraMode === 'tp') {
      camera.position.x += actualDx;
      camera.position.z += actualDz;
      controls.target.x += actualDx;
      controls.target.z += actualDz;
    }
  }
}

function updateCharacterAnimation(delta, elapsed) {
  scientistChar.root.position.set(playerPos.x, FLOOR_Y, playerPos.z);

  // Khi đứng yên và đang thao tác thí nghiệm, nhân vật quay dần về phía bàn lab
  if (!isPlayerWalking && (selectedBottle || draggedTube || isReadingPaper)) {
    const angleToBench = Math.atan2(playerPos.x, playerPos.z);
    let diff = angleToBench - playerFacingYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    playerFacingYaw += diff * Math.min(1, delta * 6);
  }
  scientistChar.root.rotation.y = playerFacingYaw;

  // Chuyển động chân khi đi lại
  const legSwing = isPlayerWalking ? Math.sin(walkCycle) * 0.48 : 0;
  scientistChar.leftLeg.rotation.x = THREE.MathUtils.lerp(scientistChar.leftLeg.rotation.x, legSwing, 0.2);
  scientistChar.rightLeg.rotation.x = THREE.MathUtils.lerp(scientistChar.rightLeg.rotation.x, -legSwing, 0.2);

  // Nhịp thở nhẹ cho thân trên
  scientistChar.torsoGroup.position.y = 3.75 + Math.sin(elapsed * 2.1) * 0.025 + (isPlayerWalking ? Math.abs(Math.sin(walkCycle)) * 0.05 : 0);

  // Tay trái: giơ cầm giấy khi đang đọc hướng dẫn
  let targetLArmX = isPlayerWalking ? -legSwing * 0.65 : 0.08;
  let targetLForeX = isPlayerWalking ? 0.2 : 0.22;
  if (isReadingPaper) {
    targetLArmX = 1.05;
    targetLForeX = 0.75;
  }
  scientistChar.leftArm.armPivot.rotation.x = THREE.MathUtils.lerp(scientistChar.leftArm.armPivot.rotation.x, targetLArmX, 0.14);
  scientistChar.leftArm.forearmPivot.rotation.x = THREE.MathUtils.lerp(scientistChar.leftArm.forearmPivot.rotation.x, targetLForeX, 0.14);

  // Tay phải: vươn ra rót lọ / lắc ống nghiệm
  let targetRArmX = isPlayerWalking ? legSwing * 0.65 : 0.08;
  let targetRForeX = isPlayerWalking ? 0.2 : 0.22;
  let targetRArmZ = 0;

  if (selectedBottle) {
    targetRArmX = isPouring ? 1.38 : 1.12;
    targetRForeX = isPouring ? 0.42 : 0.55;
    targetRArmZ = isPouring ? 0.32 : 0.08;
  } else if (draggedTube) {
    targetRArmX = 1.2;
    targetRForeX = 0.45;
    targetRArmZ = Math.sin(elapsed * 16) * (draggedTube.shakeAmount > 0 ? 0.18 : 0.03);
  }

  scientistChar.rightArm.armPivot.rotation.x = THREE.MathUtils.lerp(scientistChar.rightArm.armPivot.rotation.x, targetRArmX, 0.15);
  scientistChar.rightArm.armPivot.rotation.z = THREE.MathUtils.lerp(scientistChar.rightArm.armPivot.rotation.z, targetRArmZ, 0.15);
  scientistChar.rightArm.forearmPivot.rotation.x = THREE.MathUtils.lerp(scientistChar.rightArm.forearmPivot.rotation.x, targetRForeX, 0.15);
}

function updateFirstPersonHands(elapsed) {
  if (!fpHands.handsRoot.visible) return;

  const bobY = isPlayerWalking ? Math.abs(Math.sin(walkCycle)) * 0.028 : Math.sin(elapsed * 2.0) * 0.008;
  const bobX = isPlayerWalking ? Math.cos(walkCycle) * 0.022 : 0;

  // Tay trái (nâng lên đỡ tờ giấy hướng dẫn khi đọc)
  const lTarget = fpHands.leftRest.clone();
  let lRotX = 0.18;
  let lRotY = -0.18;
  let lRotZ = 0.1;

  if (isReadingPaper) {
    lTarget.set(-0.34, -0.18, -0.78);
    lRotX = 0.48;
    lRotY = -0.35;
    lRotZ = 0.22;
  }
  lTarget.x += bobX;
  lTarget.y += bobY;
  fpHands.leftHand.position.lerp(lTarget, 0.16);
  fpHands.leftHand.rotation.x = THREE.MathUtils.lerp(fpHands.leftHand.rotation.x, lRotX, 0.16);
  fpHands.leftHand.rotation.y = THREE.MathUtils.lerp(fpHands.leftHand.rotation.y, lRotY, 0.16);
  fpHands.leftHand.rotation.z = THREE.MathUtils.lerp(fpHands.leftHand.rotation.z, lRotZ, 0.16);

  // Tay phải (vươn tới cầm lọ rót hoặc cầm kẹp gỗ lắc/hơ ống nghiệm)
  const rTarget = fpHands.rightRest.clone();
  let rRotX = 0.18;
  let rRotY = 0.18;
  let rRotZ = -0.1;

  if (selectedBottle) {
    if (isPouring) {
      rTarget.set(0.24, -0.14, -0.84);
      rRotX = 0.35;
      rRotY = 0.28;
      rRotZ = 0.85; // Nghiêng cổ tay theo hướng rót lọ
    } else {
      rTarget.set(0.32, -0.22, -0.82);
      rRotX = 0.38;
      rRotY = 0.22;
      rRotZ = 0.15;
    }
  } else if (draggedTube) {
    rTarget.set(0.26 + draggedTube.group.rotation.z * 0.22, -0.2, -0.85);
    rRotX = 0.42;
    rRotY = 0.15;
    rRotZ = draggedTube.group.rotation.z * 0.7;
  }

  rTarget.x -= bobX;
  rTarget.y += bobY;
  fpHands.rightHand.position.lerp(rTarget, 0.18);
  fpHands.rightHand.rotation.x = THREE.MathUtils.lerp(fpHands.rightHand.rotation.x, rRotX, 0.18);
  fpHands.rightHand.rotation.y = THREE.MathUtils.lerp(fpHands.rightHand.rotation.y, rRotY, 0.18);
  fpHands.rightHand.rotation.z = THREE.MathUtils.lerp(fpHands.rightHand.rotation.z, rRotZ, 0.18);
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // 1. Di chuyển người chơi (WASD / Mũi tên)
  updatePlayerMovement(delta);

  // 2. Cập nhật Camera theo chế độ hiện tại
  if (cameraMode === 'fp') {
    const headBob = isPlayerWalking ? Math.sin(walkCycle * 2) * 0.045 : 0;
    camera.position.set(playerPos.x, PLAYER_EYE_Y + headBob, playerPos.z);
    fpEuler.set(fpPitch, fpYaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(fpEuler);
  } else {
    if (camTransition.active) {
      camera.position.lerp(camTransition.targetPos, 0.11);
      controls.target.lerp(camTransition.targetLook, 0.11);
      if (
        camera.position.distanceTo(camTransition.targetPos) < 0.03 &&
        controls.target.distanceTo(camTransition.targetLook) < 0.03
      ) {
        camTransition.active = false;
      }
    }
    controls.update();
  }

  // 3. Cập nhật Nhân vật 3D (Góc nhìn thứ 3) & Đôi tay 3D (Góc nhìn thứ nhất)
  updateCharacterAnimation(delta, elapsed);
  updateFirstPersonHands(elapsed);

  // 4. Animation Tờ giấy hướng dẫn 3D (bay sát trước camera ở bất kỳ góc nhìn nào!)
  if (paperObj) {
    if (isReadingPaper) {
      camera.getWorldDirection(camForward);
      const readDist = cameraMode === 'fp' ? 1.85 : 2.38;
      const readPos = camera.position.clone().addScaledVector(camForward, readDist);
      const targetQuat = camera.quaternion.clone().multiply(paperTiltQuat);
      paperObj.group.position.lerp(readPos, 0.18);
      paperObj.group.quaternion.slerp(targetQuat, 0.18);
    } else {
      paperObj.group.position.lerp(paperObj.restPos, 0.14);
      paperObj.group.quaternion.slerp(paperObj.restQuat, 0.14);
    }
  }

  // 5. Animation Lọ hóa chất & tia rót chất lỏng 3D
  const activeTube = getActiveTube();
  bottles.forEach((b) => {
    const isSel = selectedBottle === b;
    if (isSel && activeTube) {
      const tubeTop = activeTube.homePos;
      const hoverX = tubeTop.x + (isPouring ? 0.56 : 0.72);
      const hoverY = tubeTop.y + (isPouring ? 2.15 : 2.32);
      const hoverZ = tubeTop.z;

      b.group.position.lerp(tmpVec.set(hoverX, hoverY, hoverZ), 0.16);
      const targetRotZ = isPouring ? 1.85 : 0.28;
      b.group.rotation.z = THREE.MathUtils.lerp(b.group.rotation.z, targetRotZ, 0.16);
      b.group.rotation.y = THREE.MathUtils.lerp(b.group.rotation.y, 0, 0.16);

      if (isPouring) {
        if (activeTube.volume < 0.85) {
          const addAmt = delta * 0.24;
          activeTube.volume = Math.min(0.85, activeTube.volume + addAmt);
          activeTube.chemicals[b.chemId] = (activeTube.chemicals[b.chemId] || 0) + addAmt;
          if (!activeTube.history.includes(b.chemId)) {
            activeTube.history.push(b.chemId);
            if (currentExpId === 'lipid' && b.chemId === 'water') {
              activeTube.shakeAmount = 0;
            }
          }

          const spoutWorld = b.spoutLocal.clone().applyMatrix4(b.group.matrixWorld);
          const liquidSurfaceY = activeTube.homePos.y + activeTube.radius + activeTube.volume * 1.32;
          const streamLen = Math.max(0.15, spoutWorld.y - liquidSurfaceY);

          pourStreamMat.color.setHex(b.chem.color);
          pourStreamMat.opacity = Math.max(0.55, b.chem.opacity);
          pourStreamGroup.position.set(activeTube.homePos.x, spoutWorld.y, activeTube.homePos.z);
          pourStreamMesh.scale.set(
            1 + Math.sin(elapsed * 26) * 0.12,
            streamLen,
            1 + Math.sin(elapsed * 26) * 0.12
          );
          pourStreamGroup.visible = true;

          showMeter(`Đang rót ${b.chem.name}…`, (activeTube.volume / 0.85) * 100, 'pour');
          evaluateExperiment();
        } else {
          pourStreamGroup.visible = false;
          showMeter('Ống nghiệm đã đầy!', 100, 'pour');
        }
      } else {
        pourStreamGroup.visible = false;
      }
    } else {
      b.group.position.lerp(b.homePos, 0.14);
      b.group.rotation.z = THREE.MathUtils.lerp(b.group.rotation.z, 0, 0.16);
      b.group.rotation.y = THREE.MathUtils.lerp(b.group.rotation.y, 0, 0.16);
    }
  });

  // 6. Animation Đèn cồn
  if (lampObj) {
    const lidTarget = lampObj.isLit ? new THREE.Vector3(0.62, 0.13, 0.22) : new THREE.Vector3(0, 0.82, 0);
    lampObj.lid.position.lerp(lidTarget, 0.16);

    if (lampObj.isLit) {
      const flick = 1 + Math.sin(elapsed * 22) * 0.08 + Math.cos(elapsed * 37) * 0.05;
      lampObj.outerFlame.scale.set(1 + Math.sin(elapsed * 18) * 0.06, flick, 1 + Math.cos(elapsed * 16) * 0.06);
      lampObj.innerFlame.scale.set(1, 0.96 + Math.sin(elapsed * 28) * 0.08, 1);
      lampObj.flameLight.intensity = 2.0 + Math.sin(elapsed * 25) * 0.35;
    }
  }

  // 7. Cập nhật Ống nghiệm (mực nước, màu sắc, sôi, hơi nước, kết tủa)
  tubes.forEach((tube) => {
    if (draggedTube !== tube) {
      tube.group.position.lerp(tube.homePos, 0.15);
      tube.group.rotation.z = THREE.MathUtils.lerp(tube.group.rotation.z, 0, 0.15);
    }

    let isHeatingNow = false;
    if (draggedTube === tube && lampObj && lampObj.isLit && tube.volume > 0.05) {
      const distX = Math.abs(tube.group.position.x - lampObj.flameWorldPos.x);
      const distY = tube.group.position.y - lampObj.flameWorldPos.y;
      if (distX < 0.62 && distY > -0.25 && distY < 1.15) {
        isHeatingNow = true;
        tube.heatLevel = Math.min(1, tube.heatLevel + delta * 0.28);
        showMeter(`Đang đun nóng ${tube.label}…`, tube.heatLevel * 100, 'heat');
        evaluateExperiment();
      }
    }

    if (tube.volume > 0.008) {
      tube.liquidGroup.visible = true;
      const colH = Math.max(0.02, tube.volume * 1.32);
      tube.liqColumn.scale.y = colH;
      tube.liqTop.position.y = tube.radius + colH;

      tube.currentColor.lerp(tube.targetColor, 0.08);
      tube.liquidMat.color.copy(tube.currentColor);
      tube.liquidMat.opacity = THREE.MathUtils.lerp(tube.liquidMat.opacity, tube.targetOpacity, 0.08);

      tube.oilLayer.visible = tube.oilSeparated;
      if (tube.oilSeparated) {
        tube.oilLayer.position.y = tube.radius + colH + 0.07;
      }

      tube.precipGroup.visible = tube.showPrecipitate;

      const showBubbles = isHeatingNow || (draggedTube === tube && tube.shakeAmount > 0.05);
      tube.bubbleGroup.visible = showBubbles;
      if (showBubbles) {
        tube.bubbles.forEach((b) => {
          const prog = (elapsed * b.userData.speed + b.userData.offset) % 1;
          b.position.set(
            Math.cos(b.userData.angle + elapsed) * b.userData.rad,
            tube.radius + prog * colH,
            Math.sin(b.userData.angle + elapsed) * b.userData.rad
          );
        });
      }

      tube.steamGroup.visible = isHeatingNow && tube.heatLevel > 0.25;
      if (tube.steamGroup.visible) {
        tube.steamPuffs.forEach((puff) => {
          const p = (elapsed * 0.65 + puff.userData.phase) % 1;
          puff.position.set(
            puff.userData.xOff + Math.sin(elapsed * 2 + p * 6) * 0.05,
            tube.height + 0.05 + p * 0.85,
            0
          );
          puff.scale.setScalar(0.6 + p * 1.3);
          puff.material.opacity = (1 - p) * 0.34;
        });
      }
    } else {
      tube.liquidGroup.visible = false;
      tube.bubbleGroup.visible = false;
      tube.precipGroup.visible = false;
      tube.steamGroup.visible = false;
    }

    if (tube.activeRing.visible) {
      tube.activeRing.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.06);
    }
  });

  renderer.render(scene, camera);
}

/* =========================================================
   13. KHỞI CHẠY MẶC ĐỊNH
========================================================= */
try {
  loadExperiment('glucose');
  applyCameraMode('tp', { resetPlayer: true, silent: true });
  animate();
} catch (err) {
  console.error('Lỗi khởi tạo Phòng Lab 3D:', err);
  if (loadingEl) {
    loadingEl.classList.remove('hidden');
    loadingEl.innerHTML =
      '<div class="loading-box"><p>Không thể khởi tạo 3D WebGL. Hãy kiểm tra kết nối mạng hoặc trình duyệt.</p></div>';
  }
}
