// ============================================================
// DATA PERANGKAT DESA DENGAN KOORDINAT
// ============================================================
const perangkatData = [
    { 
        nama: 'Drs. SUHARTO, M.M.', 
        jabatan: 'Kepala Desa', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KADES'
    },
    { 
        nama: 'MAHMUDI, S.Pd', 
        jabatan: 'Sekretaris Desa', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'SEKDES'
    },
    { 
        nama: 'HADI SUYITNO', 
        jabatan: 'Kasi Pemerintahan', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KASI PEM'
    },
    { 
        nama: 'EKO DWI PRASETYO, S.Pd', 
        jabatan: 'Kasi Kesejahteraan', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KASI KES'
    },
    { 
        nama: 'NOVIANTI DIPURA S.Gz.', 
        jabatan: 'Kasi Pelayanan', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KASI YAN'
    },
    { 
        nama: 'STEPHANY KARINA, S.STP', 
        jabatan: 'Kaur TU & Umum', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KAUR TU'
    },
    { 
        nama: 'ANDRIY SASMITO, S.E.', 
        jabatan: 'Kaur Keuangan', 
        lat: -7.8779, 
        lng: 112.5247, 
        type: 'kantor',
        singkatan: 'KAUR KEU'
    },
    { 
        nama: 'SUGIANTO', 
        jabatan: 'Kadus Tinjumoyo', 
        lat: -7.8785, 
        lng: 112.5250, 
        type: 'dusun',
        singkatan: 'KADUS TIN'
    },
    { 
        nama: 'DWI PRASETYO', 
        jabatan: 'Kadus Tonggolari', 
        lat: -7.8780, 
        lng: 112.5240, 
        type: 'dusun',
        singkatan: 'KADUS TON'
    },
    { 
        nama: 'USMAN IMRON', 
        jabatan: 'Kadus Sukorembug', 
        lat: -7.8770, 
        lng: 112.5245, 
        type: 'dusun',
        singkatan: 'KADUS SUK'
    }
];

// ============================================================
// DATA RW PER DUSUN
// ============================================================
const rwData = [{
    dusun: 'Dusun Tinjumoyo',
    kadus: 'SUGIANTO',
    rwList: ['RW 01', 'RW 02', 'RW 03', 'RW 04', 'RW 05', 'RW 06'],
    alamat: 'Dusun Tinjumoyo, Desa Sidomulyo, Kec. Batu, Kota Batu, Jawa Timur 65314',
    lat: -7.8785,
    lng: 112.5250,
    maps: 'https://www.google.com/maps/search/?api=1&query=-7.8785,112.5250'
}, {
    dusun: 'Dusun Tonggolari',
    kadus: 'DWI PRASETYO',
    rwList: ['RW 07', 'RW 08', 'RW 09'],
    alamat: 'Dusun Tonggolari, Desa Sidomulyo, Kec. Batu, Kota Batu, Jawa Timur 65314',
    lat: -7.8780,
    lng: 112.5240,
    maps: 'https://www.google.com/maps/search/?api=1&query=-7.8780,112.5240'
}, {
    dusun: 'Dusun Sukorembug',
    kadus: 'USMAN IMRON',
    rwList: [ 'RW 10', 'RW 11', 'RW 12'],
    alamat: 'Dusun Sukorembug, Desa Sidomulyo, Kec. Batu, Kota Batu, Jawa Timur 65314',
    lat: -7.8770,
    lng: 112.5245,
    maps: 'https://www.google.com/maps/search/?api=1&query=-7.8770,112.5245'
}];

// ============================================================
// RENDER RW
// ============================================================
function renderRW() {
    const grid = document.getElementById('rwGrid');
    if (!grid) return;

    grid.innerHTML = rwData.map((rw, index) => {
        const icons = ['fa-tree', 'fa-mountain', 'fa-leaf'];
        const icon = icons[index % icons.length];
        return `
            <div class="rw-card" style="animation: fadeUp 0.5s ease ${index * 0.08}s both;">
                <div class="rw-header">
                    <div class="rw-icon">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="rw-header-info">
                        <div class="rw-dusun">${rw.dusun}</div>
                        <span class="rw-kadus">
                            <i class="fas fa-user-tie"></i> ${rw.kadus}
                        </span>
                    </div>
                    <div class="rw-badge-top">
                        <i class="fas fa-flag"></i> ${rw.rwList.length} RW
                    </div>
                </div>
                <div class="rw-body">
                    <div class="rw-info-item">
                        <div class="rw-icon-small">
                            <i class="fas fa-map-pin"></i>
                        </div>
                        <span class="rw-label">Alamat</span>
                        <span class="rw-value">
                            <a href="${rw.maps}" target="_blank" title="Lihat lokasi di Google Maps">
                                ${rw.alamat}
                                <i class="fas fa-external-link-alt" style="font-size:11px;margin-left:4px;"></i>
                            </a>
                        </span>
                    </div>
                    <div class="rw-tags">
                        <span class="rw-tags-label"><i class="fas fa-layer-group"></i> Daftar RW</span>
                        <div class="rw-tag-list">
                            ${rw.rwList.map(r => `<span class="rw-tag">${r}</span>`).join('')}
                        </div>
                    </div>
                    <a href="${rw.maps}" target="_blank" class="rw-map-btn">
                        <i class="fas fa-map-marked-alt"></i> Lihat Lokasi di Google Maps
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================================
// MAP DENGAN MARKER BERNAMA PERANGKAT
// ============================================================
function initMap() {
    const centerLat = -7.8779;
    const centerLng = 112.5247;
    
    const map = L.map('map', {
        zoomControl: true,
        fadeAnimation: true,
        zoomAnimation: true
    }).setView([centerLat, centerLng], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Warna marker
    const colors = {
        kantor: '#2563eb',
        dusun: '#059669'
    };

    // Buat marker untuk setiap perangkat dengan NAMA sebagai label
    perangkatData.forEach((p) => {
        const color = colors[p.type] || '#2563eb';
        const icon = p.type === 'kantor' ? 'fa-building' : 'fa-tree';
        
        // Buat marker dengan label nama
        const markerHtml = `
            <div style="
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
            ">
                <div style="
                    background: ${color}; 
                    width: 44px; 
                    height: 44px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    border: 3px solid white; 
                    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
                    transition: transform 0.3s;
                    font-size: 16px;
                    font-weight: 700;
                    color: white;
                ">
                    ${p.nama.charAt(0)}
                </div>
                <div style="
                    background: rgba(15, 23, 42, 0.85);
                    backdrop-filter: blur(8px);
                    color: white;
                    padding: 2px 10px;
                    border-radius: 6px;
                    font-size: 10px;
                    font-weight: 600;
                    margin-top: 4px;
                    white-space: nowrap;
                    max-width: 100px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
                    border: 1px solid rgba(255,255,255,0.1);
                ">
                    ${p.nama.length > 12 ? p.nama.substring(0, 12) + '...' : p.nama}
                </div>
                <div style="
                    position: absolute;
                    bottom: -8px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 0;
                    height: 0;
                    border-left: 6px solid transparent;
                    border-right: 6px solid transparent;
                    border-top: 8px solid rgba(15, 23, 42, 0.85);
                "></div>
            </div>
        `;

        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: markerHtml,
            iconSize: [70, 70],
            iconAnchor: [35, 70]
        });

        const marker = L.marker([p.lat, p.lng], {
            icon: customIcon,
            title: `${p.nama} - ${p.jabatan}`
        }).addTo(map);

        // Popup detail
        const popupContent = `
            <div style="
                padding: 12px;
                min-width: 220px;
                font-family: 'Inter', sans-serif;
            ">
                <div style="
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 10px;
                ">
                    <div style="
                        width: 44px;
                        height: 44px;
                        border-radius: 50%;
                        background: ${color};
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: 700;
                        font-size: 18px;
                        flex-shrink: 0;
                    ">${p.nama.charAt(0)}</div>
                    <div>
                        <strong style="font-size: 15px; color: #0f172a; display: block;">${p.nama}</strong>
                        <span style="font-size: 12px; color: ${color}; font-weight: 600;">
                            ${p.type === 'kantor' ? '🏛️' : '🌳'} ${p.jabatan}
                        </span>
                    </div>
                </div>
                <div style="
                    font-size: 12px;
                    color: #475569;
                    border-top: 1px solid #e2e8f0;
                    padding-top: 10px;
                    line-height: 1.6;
                ">
                    <div><i class="fas fa-map-marker-alt" style="color: ${color}; width: 16px;"></i> ${p.type === 'kantor' ? 'Kantor Desa Sidomulyo' : p.jabatan}</div>
                    <div style="margin-top: 4px;"><i class="fas fa-tag" style="color: ${color}; width: 16px;"></i> ${p.singkatan}</div>
                </div>
                <a href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" 
                   target="_blank" 
                   style="
                       display: inline-block;
                       margin-top: 10px;
                       padding: 6px 18px;
                       background: ${color};
                       color: white;
                       border-radius: 8px;
                       font-size: 12px;
                       font-weight: 600;
                       text-decoration: none;
                       width: 100%;
                       text-align: center;
                   ">
                    <i class="fas fa-external-link-alt"></i> Buka di Google Maps
                </a>
            </div>
        `;

        marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'custom-popup'
        });
    });

    // Tambah marker untuk RW (dusun)
    const dusunData = [
        { name: 'Dusun Tinjumoyo', lat: -7.8785, lng: 112.5250, rw: 'RW 01-04', kadus: 'SUGIANTO' },
        { name: 'Dusun Tonggolari', lat: -7.8780, lng: 112.5240, rw: 'RW 05-08', kadus: 'DWI PRASETYO' },
        { name: 'Dusun Sukorembug', lat: -7.8770, lng: 112.5245, rw: 'RW 09-12', kadus: 'USMAN IMRON' }
    ];

    dusunData.forEach((d) => {
        const markerHtml = `
            <div style="
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
            ">
                <div style="
                    background: #059669; 
                    width: 36px; 
                    height: 36px; 
                    border-radius: 50%; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    border: 3px solid white; 
                    box-shadow: 0 4px 16px rgba(0,0,0,0.3);
                    font-size: 14px;
                    color: white;
                ">
                    🌳
                </div>
                <div style="
                    background: rgba(5, 150, 105, 0.9);
                    color: white;
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-size: 9px;
                    font-weight: 600;
                    margin-top: 3px;
                    white-space: nowrap;
                    max-width: 80px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                ">
                    ${d.rw}
                </div>
            </div>
        `;

        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: markerHtml,
            iconSize: [50, 50],
            iconAnchor: [25, 50]
        });

        const marker = L.marker([d.lat, d.lng], {
            icon: customIcon,
            title: d.name
        }).addTo(map);

        const popupContent = `
            <div style="padding: 10px; min-width: 180px; font-family: 'Inter', sans-serif;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                    <div style="
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        background: #059669;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-size: 14px;
                    ">🌳</div>
                    <div>
                        <strong style="font-size: 14px; color: #0f172a;">${d.name}</strong>
                        <div style="font-size: 11px; color: #059669; font-weight: 600;">
                            ${d.rw} · ${d.kadus}
                        </div>
                    </div>
                </div>
                <div style="
                    font-size: 11px;
                    color: #475569;
                    border-top: 1px solid #e2e8f0;
                    padding-top: 6px;
                ">
                    <i class="fas fa-map-marker-alt" style="color: #059669;"></i> Desa Sidomulyo, Kec. Batu
                </div>
                <a href="https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}" 
                   target="_blank" 
                   style="
                       display: inline-block;
                       margin-top: 6px;
                       padding: 4px 14px;
                       background: #059669;
                       color: white;
                       border-radius: 6px;
                       font-size: 11px;
                       font-weight: 600;
                       text-decoration: none;
                       width: 100%;
                       text-align: center;
                   ">
                    <i class="fas fa-external-link-alt"></i> Buka di Google Maps
                </a>
            </div>
        `;

        marker.bindPopup(popupContent, {
            maxWidth: 250,
            className: 'custom-popup'
        });
    });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    renderRW();
    initMap();
});