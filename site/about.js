(() => {
  const stage = document.getElementById('photo-stage')
  const stamp = document.getElementById('live-stamp')
  const reaction = document.getElementById('stamp-reaction')
  const paletteButtons = Array.from(document.querySelectorAll('[data-stamp]'))
  if (!stage || !stamp || !reaction || !paletteButtons.length) return

  const meta = {
    '0': { label: '참 잘했어요', msg: '걸어온 것도 참 잘했어요!' },
    '1': { label: '별', msg: '오늘의 반짝이는 순간에 별 꾹!' },
    '2': { label: '하트', msg: '마음이 따뜻해져서 하트 하나!' },
    '3': { label: '네잎클로버', msg: '오늘 하루에 행운이 가득하길!' },
    '4': { label: '꽃', msg: '사소한 오늘도 꽃처럼 예뻐요!' },
  }

  let current = '0'

  function renderStampGraphic(id) {
    stamp.innerHTML = ''
    if (id === '0') {
      const seal = document.createElement('span')
      seal.className = 'seal-sprite'
      stamp.appendChild(seal)
    } else {
      const img = document.createElement('img')
      img.className = 'stamp-svg'
      img.src = '../site/stamp' + id + '.svg'
      img.alt = ''
      stamp.appendChild(img)
    }
  }

  function setPosition(gx, gy) {
    for (let i = 0; i < 5; i++) {
      stamp.classList.remove('gx-' + i, 'gy-' + i)
    }
    stamp.classList.add('gx-' + gx, 'gy-' + gy)
  }

  function selectStamp(id) {
    current = id
    paletteButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.stamp === id))
    })
    renderStampGraphic(id)
    reaction.textContent = meta[id].msg
  }

  paletteButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      selectStamp(btn.dataset.stamp)
    })
  })

  stage.addEventListener('click', event => {
    const rect = stage.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const xRatio = event.clientX ? (event.clientX - rect.left) / rect.width : 0.64
    const yRatio = event.clientY ? (event.clientY - rect.top) / rect.height : 0.44
    const gx = Math.min(4, Math.max(0, Math.round(xRatio * 4)))
    const gy = Math.min(4, Math.max(0, Math.round(yRatio * 4)))
    setPosition(gx, gy)
    reaction.textContent = meta[current].msg
  })
})()
