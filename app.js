const btns = document.querySelectorAll("button");

for (let i = 0; i < btns.length; i++) {
	btns[i].addEventListener("mousedown", (e) => {
		if (e.button == 0) {
			btns[i].classList.add("red");
			btns[i].classList.remove("green");
		} else if (e.button == 2) {
			btns[i].classList.add("green");
			btns[i].classList.remove("red   ");
		}
	});
}
