firstBox = document.querySelector("#firstBox")
secondBox = document.querySelector("#secondBox")
body = document.querySelector("body")
p = document.querySelector("p")

original_body = body.style.background

firstBox.addEventListener("input", () => {
    body.style.background = `linear-gradient(to right, ${firstBox.value}, ${secondBox.value})`
    p.innerHTML = `linear-gradient(to right, ${firstBox.value}, ${secondBox.value})`
})

secondBox.addEventListener("input", () => {
    body.style.background = `linear-gradient(to right, ${firstBox.value}, ${secondBox.value})`
    p.innerHTML = `linear-gradient(to right, ${firstBox.value}, ${secondBox.value})`
})

