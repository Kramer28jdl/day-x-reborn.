(() => {
  const el = id => document.getElementById(id)
  const main = document.querySelector('main')
  const modal = el('sheet'), panel = el('content')
  const initial = {level:4, xp:3280, ammo:124, cash:1475, water:3, energy:82}
  const state = {...initial}
  const labels = {level:'Уровень', xp:'Опыт', ammo:'Патроны', cash:'Деньги', water:'Вода', energy:'Бодрость'}
  const limits = {level:99, xp:4800, ammo:999, cash:9999, water:99, energy:100}
  const history = ['Прибытие в мотель «Луна Койота».']
  const resources = ['ammo','cash','water']
  let inspected = false

  function add(tag, text, parent=panel) {
    const node = document.createElement(tag)
    node.textContent = text
    parent.append(node)
    return node
  }
  function open(title) {
    panel.replaceChildren()
    el('heading').textContent = title
    if (!modal.open) modal.showModal()
    modal.scrollTop = 0
    el('dismiss').focus()
  }
  function choice(label, action) {
    const button = add('button',label)
    button.className = 'choice'
    button.onclick = action
  }
  function art(button, key, label) {
    button.style.setProperty('--art','url(ui/'+key+'.png)')
    button.setAttribute('aria-label',label)
  }
  function render() {
    el('level').textContent = state.level
    el('xp').textContent = state.xp+' / 4800'
    el('experience').value = state.xp
    el('percent').textContent = state.energy+'%'
    el('stamina').value = state.energy
    resources.forEach(key => {
      const node = el(key)
      node.textContent = (key==='cash'?'$ ':'')+state[key]
      node.setAttribute('aria-label',labels[key]+' '+node.textContent)
    })
  }
  function edit(keys) {
    open('Показатели')
    add('p','Проверка интерфейса. Значения действуют до перезагрузки и не влияют на бой.')
    for (const key of keys) {
      const label = add('label','')
      const value = add('output','',label)
      const input = add('input','',label)
      input.type = 'range'
      input.min = key==='level'?1:0
      input.max = limits[key]
      input.value = state[key]
      input.setAttribute('aria-label',labels[key])
      input.oninput = () => {
        state[key] = Number(input.value)
        value.textContent = labels[key]+' · '+state[key]
        render()
      }
      input.oninput()
    }
    choice('Готово',()=>modal.close())
  }
  function battle() {
    modal.close()
    el('motel').hidden = true
    main.hidden = false
    history.push('Открыт бой с Хансеном.')
  }
  function inspect() {
    open('Осмотр мотеля')
    add('p','Слева у крыльца стоит старый пикап. Под навесом горит свет. За ветряком дорога уходит в пустошь.')
    if (!inspected) history.push('Осмотрены стоянка и вход в мотель.')
    inspected = true
    choice('Осмотреть пикап',()=>{
      open('Стоянка')
      add('p','На капоте облупилась краска. Из-под колёс к мотелю тянутся мокрые следы.')
      history.push('Осмотрен пикап.')
      choice('К входу',inspect)
    })
    choice('Войти в бой с Хансеном',battle)
  }
  const sections = {
    map:['Карта',()=>{
      add('p','Вы здесь · Мотель «Луна Койота». Другие маршруты пока недоступны.')
      choice('Осмотреться',inspect)
    }],
    character:['Персонаж',()=>{
      add('p','Кай · Уровень '+state.level+' · Опыт '+state.xp+' / 4800')
      add('p','Бодрость '+state.energy+'%. В отдельном бою за Stel осталось '+p+' из '+pm+' HP.')
      choice('Показатели Кая',()=>edit(['level','xp','energy']))
    }],
    equipment:['Экипировка',()=>{
      add('p','Боевой запас Stel · аптечки '+h+' / 3. Смена снаряжения пока недоступна.')
      choice('К бою с Хансеном',battle)
    }],
    inventory:['Инвентарь',()=>{
      resources.forEach((key,i)=>{
        const row = add('p','')
        const icon = add('img','',row)
        icon.src='motel/ui/'+['item_ammo_box','cash','item_water_bottle'][i]+'.png'
        icon.alt=''
        row.append(labels[key]+' · '+state[key])
      })
      choice('Показатели ресурсов',()=>edit(resources))
    }],
    quests:['Задания',()=>{
      add('p',(inspected?'Выполнено':'Цель осмотра')+' · Осмотреть стоянку и вход в мотель.')
      choice(inspected?'Повторить осмотр':'Осмотреться',inspect)
    }],
    journal:['Журнал',()=>{
      for(const entry of history.slice(-20).reverse()) add('p',entry)
      for(const entry of Array.from(el('log').children).slice(0,8)) add('p',entry.textContent)
    }],
    settings:['Настройки',()=>{
      add('p','ДЕНЬ X · 0.2.0 · Предпросмотр')
      choice('Настроить показатели',()=>edit(Object.keys(initial)))
      choice('Вернуть исходные значения',()=>{
        Object.assign(state,initial)
        render()
        modal.close()
      })
    }]
  }
  function show(key) {
    const [label, draw] = sections[key]
    open(label)
    draw()
  }
  for(const key of resources) {
    const node = add('button','',document.querySelector('header'))
    node.id = key
    node.className = 'resource'
    art(node,key,labels[key])
    node.onclick = ()=>edit([key])
  }
  for(const [key,[label]] of Object.entries(sections)) {
    const node = add('button','',document.querySelector('nav'))
    art(node,'nav_'+key,label)
    node.onclick = ()=>show(key)
  }
  el('energy').onclick = ()=>edit(['energy'])
  el('face').onclick = el('profile').onclick = ()=>show('character')
  el('inspect').onclick = inspect
  el('dismiss').onclick = ()=>modal.close()
  el('return').onclick = ()=>{
    main.hidden = true
    el('motel').hidden = false
  }
  const scene = el("scene")
  new ResizeObserver(() => {
    scene.scrollLeft = (scene.scrollWidth - scene.clientWidth) * 0.42
  }).observe(scene)
  render()
})()
