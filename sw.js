const CACHE = 'shici-v11';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon.ico',
  './img/p01.jpg', './img/p02.jpg', './img/p03.jpg', './img/p04.jpg', './img/p05.jpg', './img/p06.jpg', './img/p07.jpg', './img/p08.jpg', './img/p09.jpg', './img/p10.jpg', './img/p11.jpg', './img/p12.jpg', './img/p13.jpg', './img/p14.jpg', './img/p15.jpg', './img/p16.jpg', './img/p17.jpg', './img/p18.jpg', './img/p19.jpg', './img/p20.jpg', './img/p21.jpg', './img/p22.jpg', './img/p23.jpg', './img/p24.jpg', './img/p25.jpg', './img/p26.jpg', './img/p27.jpg', './img/p28.jpg', './img/p29.jpg', './img/p30.jpg', './img/p31.jpg', './img/p32.jpg', './img/p33.jpg', './img/p34.jpg', './img/p35.jpg', './img/p36.jpg', './img/p37.jpg', './img/p38.jpg', './img/p39.jpg', './img/p40.jpg', './img/p41.jpg', './img/p42.jpg', './img/p43.jpg', './img/p44.jpg', './img/p45.jpg', './img/p46.jpg', './img/p47.jpg', './img/p48.jpg', './img/p49.jpg', './img/p50.jpg', './img/p51.jpg', './img/p52.jpg', './img/p53.jpg', './img/p54.jpg', './img/p55.jpg', './img/p56.jpg', './img/p57.jpg', './img/p58.jpg', './img/p59.jpg', './img/p60.jpg', './img/p61.jpg', './img/p62.jpg', './img/p63.jpg', './img/p64.jpg', './img/p65.jpg', './img/p66.jpg', './img/p67.jpg', './img/p68.jpg', './img/p69.jpg', './img/p70.jpg', './img/p71.jpg', './img/p72.jpg', './img/p73.jpg', './img/p74.jpg', './img/p75.jpg', './img/p76.jpg', './img/p77.jpg', './img/p78.jpg', './img/p79.jpg', './img/p80.jpg', './img/p81.jpg', './img/p82.jpg', './img/p83.jpg', './img/p84.jpg', './img/p85.jpg', './img/p86.jpg', './img/p87.jpg', './img/p88.jpg', './img/p89.jpg', './img/p90.jpg', './img/p91.jpg', './img/p92.jpg', './img/p93.jpg', './img/p94.jpg', './img/p95.jpg', './img/p96.jpg', './img/p97.jpg', './img/p98.jpg', './img/p99.jpg', './img/p100.jpg', './img/p101.jpg', './img/p102.jpg', './img/p103.jpg', './img/p104.jpg', './img/p105.jpg', './img/p106.jpg', './img/p107.jpg', './img/p108.jpg', './img/p109.jpg', './img/p110.jpg', './img/p111.jpg', './img/p112.jpg', './img/p113.jpg', './img/p114.jpg', './img/p115.jpg', './img/p116.jpg', './img/p117.jpg', './img/p118.jpg', './img/p119.jpg', './img/p120.jpg', './img/p121.jpg', './img/p122.jpg', './img/p123.jpg', './img/p124.jpg', './img/p125.jpg', './img/p126.jpg', './img/p127.jpg', './img/p128.jpg', './img/p129.jpg', './img/p130.jpg', './img/p131.jpg', './img/p132.jpg', './img/p133.jpg', './img/p134.jpg', './img/p135.jpg', './img/p136.jpg', './img/p137.jpg', './img/p138.jpg', './img/p139.jpg', './img/p140.jpg', './img/p141.jpg', './img/p142.jpg', './img/p143.jpg', './img/p144.jpg', './img/p145.jpg', './img/p146.jpg', './img/p147.jpg', './img/p148.jpg', './img/p149.jpg', './img/p150.jpg', './img/p151.jpg', './img/p152.jpg', './img/p153.jpg', './img/p154.jpg', './img/p155.jpg', './img/p156.jpg', './img/p157.jpg', './img/p158.jpg', './img/p159.jpg', './img/p160.jpg', './img/p161.jpg', './img/p162.jpg', './img/p163.jpg', './img/p164.jpg', './img/p165.jpg', './img/p166.jpg', './img/p167.jpg', './img/p168.jpg', './img/p169.jpg', './img/p170.jpg', './img/p171.jpg', './img/p172.jpg', './img/p173.jpg', './img/p174.jpg', './img/p175.jpg', './img/p176.jpg', './img/p177.jpg', './img/p178.jpg', './img/p179.jpg', './img/p180.jpg', './img/p181.jpg', './img/p182.jpg', './img/p183.jpg', './img/p184.jpg', './img/p185.jpg', './img/p186.jpg', './img/p187.jpg', './img/p188.jpg', './img/p189.jpg', './img/p190.jpg', './img/p191.jpg', './img/p192.jpg', './img/p193.jpg', './img/p194.jpg', './img/p195.jpg', './img/p196.jpg', './img/p197.jpg', './img/p198.jpg', './img/p199.jpg', './img/p200.jpg', './img/p201.jpg', './img/p202.jpg', './img/p203.jpg', './img/p204.jpg', './img/p205.jpg', './img/p206.jpg', './img/p207.jpg', './img/p208.jpg', './img/p209.jpg', './img/p210.jpg', './img/p211.jpg', './img/p212.jpg', './img/p213.jpg', './img/p214.jpg', './img/p215.jpg', './img/p216.jpg', './img/p217.jpg', './img/p218.jpg', './img/p219.jpg', './img/p220.jpg', './img/p221.jpg', './img/p222.jpg', './img/p223.jpg', './img/p224.jpg', './img/p225.jpg', './img/p226.jpg', './img/p227.jpg', './img/p228.jpg', './img/p229.jpg', './img/p230.jpg', './img/p231.jpg', './img/p232.jpg', './img/p233.jpg', './img/p234.jpg', './img/p235.jpg', './img/p236.jpg', './img/p237.jpg', './img/p238.jpg', './img/p239.jpg', './img/p240.jpg', './img/p241.jpg', './img/p242.jpg', './img/p243.jpg', './img/p244.jpg', './img/p245.jpg', './img/p246.jpg', './img/p247.jpg', './img/p248.jpg', './img/p249.jpg', './img/p250.jpg', './img/p251.jpg', './img/p252.jpg', './img/p253.jpg', './img/p254.jpg', './img/p255.jpg', './img/p256.jpg', './img/p257.jpg', './img/p258.jpg', './img/p259.jpg', './img/p260.jpg', './img/p261.jpg', './img/p262.jpg', './img/p263.jpg', './img/p264.jpg', './img/p265.jpg', './img/p266.jpg', './img/p267.jpg', './img/p268.jpg', './img/p269.jpg', './img/p270.jpg', './img/p271.jpg', './img/p272.jpg', './img/p273.jpg', './img/p274.jpg', './img/p275.jpg', './img/p276.jpg', './img/p277.jpg', './img/p278.jpg', './img/p279.jpg', './img/p280.jpg', './img/p281.jpg', './img/p282.jpg', './img/p283.jpg', './img/p284.jpg', './img/p285.jpg', './img/p286.jpg', './img/p287.jpg', './img/p288.jpg', './img/p289.jpg', './img/p290.jpg', './img/p291.jpg', './img/p292.jpg', './img/p293.jpg', './img/p294.jpg', './img/p295.jpg', './img/p296.jpg', './img/p297.jpg', './img/p298.jpg', './img/p299.jpg', './img/p300.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});




