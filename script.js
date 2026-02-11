const sidebar = document.getElementById("sidebar")
const overlay = document.getElementById("overlay")
const menuBtn = document.getElementById("menuBtn")
const closeBtn = document.getElementById("closeBtn")
const themeBtn = document.getElementById("themeBtn")

const heroBg = document.getElementById("heroBg")
const links = Array.from(document.querySelectorAll(".sideLink"))
const sections = Array.from(document.querySelectorAll("main section"))

const video = document.getElementById("featuredVideo")
const videoWrap = document.getElementById("videoWrap")

const cards = Array.from(document.querySelectorAll(".projCard"))
const previewTitle = document.getElementById("previewTitle")
const previewDesc = document.getElementById("previewDesc")
const previewTags = document.getElementById("previewTags")

const modal = document.getElementById("modal")
const modalTitle = document.getElementById("modalTitle")
const modalDesc = document.getElementById("modalDesc")
const modalTags = document.getElementById("modalTags")
const modalClose = document.getElementById("modalClose")

const contactForm = document.getElementById("contactForm")
const formStatus = document.getElementById("formStatus")

document.getElementById("year").textContent = new Date().getFullYear()

function openSidebar(){
sidebar.classList.add("open")
overlay.classList.add("show")
sidebar.setAttribute("aria-hidden","false")
}

function closeSidebar(){
sidebar.classList.remove("open")
overlay.classList.remove("show")
sidebar.setAttribute("aria-hidden","true")
}

menuBtn.addEventListener("click", openSidebar)
closeBtn.addEventListener("click", closeSidebar)
overlay.addEventListener("click", closeSidebar)

links.forEach(a => {
a.addEventListener("click", (e) => {
e.preventDefault()
const id = a.getAttribute("href")
closeSidebar()
document.querySelector(id).scrollIntoView({behavior:"smooth", block:"start"})
})
})

window.addEventListener("scroll", () => {
heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`
setActiveLink()
})

function setActiveLink(){
let activeId = "hero"
sections.forEach(sec => {
const r = sec.getBoundingClientRect()
if(r.top <= 120 && r.bottom >= 140) activeId = sec.id
})
links.forEach(a => a.classList.toggle("active", a.dataset.section === activeId))
}

themeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark")
})

function renderTags(container, tagsStr){
container.innerHTML = ""
tagsStr.split(",").map(t => t.trim()).filter(Boolean).forEach(t => {
const span = document.createElement("span")
span.className = "tag"
span.textContent = t
container.appendChild(span)
})
}

cards.forEach(card => {
card.addEventListener("mouseenter", () => {
previewTitle.textContent = card.dataset.title
previewDesc.textContent = card.dataset.desc
renderTags(previewTags, card.dataset.tags)
})
card.addEventListener("mouseleave", () => {
previewTitle.textContent = "Hover a project"
previewDesc.textContent = "Project details will appear here."
previewTags.innerHTML = ""
})
card.addEventListener("click", () => {
openModal(card.dataset.title, card.dataset.desc, card.dataset.tags)
})
})

function openModal(title, desc, tags){
modalTitle.textContent = title
modalDesc.textContent = desc
renderTags(modalTags, tags)
modal.classList.add("show")
modal.setAttribute("aria-hidden","false")
}

function closeModal(){
modal.classList.remove("show")
modal.setAttribute("aria-hidden","true")
}

modalClose.addEventListener("click", closeModal)
modal.addEventListener("click", (e) => {
if(e.target === modal) closeModal()
})

const revealEls = Array.from(document.querySelectorAll(".reveal"))
const revealObs = new IntersectionObserver((entries) => {
entries.forEach(en => {
if(en.isIntersecting) en.target.classList.add("show")
})
},{threshold:0.18})
revealEls.forEach(el => revealObs.observe(el))

const videoObs = new IntersectionObserver((entries) => {
entries.forEach(en => {
if(en.isIntersecting){
video.play().catch(()=>{})
videoWrap.classList.add("playing")
}else{
video.pause()
videoWrap.classList.remove("playing")
}
})
},{threshold:0.45})
videoObs.observe(videoWrap)

video.addEventListener("play", () => videoWrap.classList.add("playing"))
video.addEventListener("pause", () => videoWrap.classList.remove("playing"))

function isTypingTarget(){
const el = document.activeElement
if(!el) return false
const tag = el.tagName
return tag === "INPUT" || tag === "TEXTAREA" || el.isContentEditable
}

function getClosestSectionIndex(){
let best = 0
let bestDist = Infinity
sections.forEach((sec,i) => {
const r = sec.getBoundingClientRect()
const dist = Math.abs(r.top - 90)
if(dist < bestDist){
bestDist = dist
best = i
}
})
return best
}

function goSection(step){
const current = getClosestSectionIndex()
let next = current + step
if(next < 0) next = 0
if(next >= sections.length) next = sections.length - 1
sections[next].scrollIntoView({behavior:"smooth", block:"start"})
}

document.addEventListener("keydown", (e) => {
if(e.key === "Escape"){
closeSidebar()
closeModal()
}
if(isTypingTarget()) return
if(e.key === "ArrowDown") goSection(1)
if(e.key === "ArrowUp") goSection(-1)
})

contactForm.addEventListener("submit", (e) => {
e.preventDefault()
const name = document.getElementById("name").value.trim()
const email = document.getElementById("email").value.trim()
const message = document.getElementById("message").value.trim()
if(!name || !email || !message){
formStatus.textContent = "Please fill out all fields."
return
}
formStatus.textContent = "Message sent (demo form)."
contactForm.reset()
})

window.addEventListener("click", (e) => {
if(sidebar.classList.contains("open") && !sidebar.contains(e.target) && e.target !== menuBtn && !menuBtn.contains(e.target)){
closeSidebar()
}
})

setActiveLink()
