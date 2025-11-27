var acc = document.getElementsByClassName("acordion");
var i;

for (i = 0; i < acc.length; i++) {
	acc[i].addEventListener("click", function () {
		this.classList.toggle("active");
		var panel = this.nextElementSibling;
		if (panel.style.display === "block") {
			panel.style.display = "none";
		} else {
			panel.style.display = "block";
		}
	});
}

window.onload = function () {
	const notice = document.getElementById('avertizare-limba');
	notice.style.display = 'block';
	setTimeout(() => {
		notice.style.display = 'none';
	}, 10000);
};