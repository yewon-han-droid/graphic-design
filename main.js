/*
  Ether Guild (EG) - Energy Diagram Core
  Style: Pure White / Technical Diagram / Axial Energy Map
*/

const tradeSlider = document.getElementById('trade-volume');
const statusText = document.getElementById('status-text');
const container = document.getElementById('canvas-container');

let width = window.innerWidth;
let height = window.innerHeight;
let tradeMagnitude = 30; // 0 to 100

// Canvas 2D 렌더링 설정
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
container.appendChild(canvas);

canvas.width = width;
canvas.height = height;

// 궤도 정보 클래스 (Planetary Orbits style)
class EnergyOrbit {
    constructor(index, radiusX, radiusY, speed, color) {
        this.index = index;
        this.radiusX = radiusX;
        this.radiusY = radiusY;
        this.baseSpeed = speed;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.nodeX = 0;
        this.nodeY = 0;
    }

    update() {
        const currentSpeed = this.baseSpeed * (0.3 + (tradeMagnitude / 50));
        this.angle += currentSpeed;
        
        // 타원 궤도 좌표 계산 (Perspective tilt)
        this.nodeX = width / 2 + Math.cos(this.angle) * this.radiusX;
        this.nodeY = height / 2 - 180 + Math.sin(this.angle) * this.radiusY;
    }

    draw() {
        // 1. 타원 궤도 라인 (하늘의 궤도)
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(width / 2, height / 2 - 180, this.radiusX, this.radiusY, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.12)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.restore();

        // 2. 수직 에너지 링크 (궤도 노드 -> 중앙 인간형 연동)
        const targetY = height / 2 + (this.index * 45) - 80;
        ctx.beginPath();
        ctx.setLineDash([1, 2]);
        ctx.moveTo(this.nodeX, this.nodeY);
        ctx.lineTo(this.nodeX, targetY);
        ctx.lineTo(width / 2, targetY);
        const linkAlpha = (tradeMagnitude / 100) * 0.4 + 0.1;
        ctx.strokeStyle = `rgba(0, 0, 0, ${linkAlpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.setLineDash([]);

        // 3. 궤도 노드 (행성형 도트)
        ctx.beginPath();
        ctx.arc(this.nodeX, this.nodeY, 5, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.stroke();

        // 4. 수직축 에너지 포인트 (차크라 포인트)
        ctx.beginPath();
        ctx.arc(width / 2, targetY, 4, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 0.5;
        ctx.stroke();
    }
}

// 오비탈 초기화 (원색 포인트 적용 - 천체 모티프)
const orbits = [
    new EnergyOrbit(0, 110, 35, 0.006, '#ff3b30'), // Inner - Red
    new EnergyOrbit(1, 170, 50, -0.004, '#ff9500'), // Brown/Orange
    new EnergyOrbit(2, 240, 70, 0.003, '#4cd964'), // Green
    new EnergyOrbit(3, 320, 90, -0.002, '#007aff'), // Blue
    new EnergyOrbit(4, 410, 115, 0.0015, '#5856d6'), // Purple
    new EnergyOrbit(5, 510, 145, -0.001, '#8e8e93'), // Gray
];

function animate() {
    // 배경 클리어 (화이트)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // 중앙 수직 에너지 축 (Central Spine)
    const spineTop = height / 2 - 280;
    const spineBottom = height / 2 + 350;
    ctx.beginPath();
    ctx.moveTo(width / 2, spineTop);
    ctx.lineTo(width / 2, spineBottom);
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(width / 2, spineTop);
    ctx.lineTo(width / 2, spineBottom);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // 인간 실루엣 레이어 (아주 연하게)
    ctx.save();
    ctx.translate(width / 2, height / 2 + 80);
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#000';
    // 머리
    ctx.beginPath();
    ctx.arc(0, -180, 25, 0, Math.PI * 2);
    ctx.fill();
    // 몸통
    ctx.beginPath();
    ctx.moveTo(-20, -150);
    ctx.lineTo(20, -150);
    ctx.lineTo(25, -20);
    ctx.lineTo(-25, -20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 궤도 업데이트 및 드로잉
    orbits.forEach(orbit => {
        orbit.update();
        orbit.draw();
    });

    requestAnimationFrame(animate);
}

// 슬라이더 이벤트 핸들러
if (tradeSlider) {
    tradeSlider.oninput = function() {
        tradeMagnitude = parseInt(this.value);
        
        // 상태 텍스트 반응
        if (tradeMagnitude > 85) {
            statusText.innerText = "OVERFLOW";
            statusText.style.background = "#ff3b30";
        } else if (tradeMagnitude > 55) {
            statusText.innerText = "PEAK_ENERGY";
            statusText.style.background = "#000";
        } else {
            statusText.innerText = "STABLE";
            statusText.style.background = "#888";
        }
    };
}

// 윈도우 리사이즈 대응
window.onresize = function() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
};

animate();
