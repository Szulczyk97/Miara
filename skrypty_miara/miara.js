window.addEventListener("load",()=>{
	
	let przelicz = document.getElementById("przelicz");
	przelicz.addEventListener("click",()=>{
		
		let ilosc = document.getElementById("wartosc");
		let ile = ilosc.value;

		class oblicz{
			constructor(wartosc){
				this.wartosc = wartosc;
			}
			wylicz(){
				let blad = document.getElementById("blad");
				let wyswietl = document.getElementById("wynik");

				if(this.wartosc < 0){
					blad.textContent = "Podana wartość nie może być ujemna!";
					ilosc.style.border = "3px solid red";
					wyswietl.style.display = "none";
				}else if(this.wartosc == 0){
					blad.textContent = "To pole jest wymagane!";
					ilosc.style.border = "3px solid red";
					wyswietl.style.display = "none";
				}else if(this.wartosc > 100000000){
					blad.textContent = "Podana wartość jest za duża!";
					ilosc.style.border = "3px solid red";
					wyswietl.style.display = "none";
				}else{
					blad.textContent = "";
					ilosc.style.border = "";
					wyswietl.style.display = "block";
					let pokaz = document.getElementsByClassName("ile");
					for(let i of pokaz){
						i.textContent = this.wartosc;
					}


					const mile_na_km = document.getElementById("mile_na_km");
					let wynik_mile_na_km = this.wartosc * 1.609;
					mile_na_km.textContent = wynik_mile_na_km.toFixed(2);
					const mile_na_metry = document.getElementById("mile_na_metry");
					let wynik_mile_na_metry = this.wartosc * 1609.344;
					mile_na_metry.textContent = wynik_mile_na_metry.toFixed(2);
					const mile_na_st = document.getElementById("mile_na_st");
					let wynik_mile_na_st = this.wartosc * 5280;
					mile_na_st.textContent = wynik_mile_na_st.toFixed(2);
					const mile_na_dm = document.getElementById("mile_na_dm");
					let wynik_mile_na_dm = this.wartosc * 16093.44;
					mile_na_dm.textContent = wynik_mile_na_dm.toFixed(2);
					const mile_na_cal = document.getElementById("mile_na_cal");
					let wynik_mile_na_cal = this.wartosc * 63360;
					mile_na_cal.textContent = wynik_mile_na_cal.toFixed(2);
					const mile_na_cm = document.getElementById("mile_na_cm");
					let wynik_mile_na_cm = this.wartosc * 160934.4;
					mile_na_cm.textContent = wynik_mile_na_cm.toFixed(2);
					const mile_na_mm = document.getElementById("mile_na_mm");
					let wynik_mile_na_mm = this.wartosc * 1609344;
					mile_na_mm.textContent = wynik_mile_na_mm.toFixed(2);


					const km_na_mile = document.getElementById("km_na_mile");
					let wynik_km_na_mile = this.wartosc * 0.62;
					km_na_mile.textContent = wynik_km_na_mile.toFixed(2);
					const km_na_metry = document.getElementById("km_na_metry");
					let wynik_km_na_metry = this.wartosc * 1000;
					km_na_metry.textContent = wynik_km_na_metry.toFixed(2);
					const km_na_st = document.getElementById("km_na_st");
					let wynik_km_na_st = this.wartosc * 3280.84;
					km_na_st.textContent = wynik_km_na_st.toFixed(2);
					const km_na_dm = document.getElementById("km_na_dm");
					let wynik_km_na_dm = this.wartosc * 10000;
					km_na_dm.textContent = wynik_km_na_dm.toFixed(2);
					const km_na_cal = document.getElementById("km_na_cal");
					let wynik_km_na_cal = this.wartosc * 39370.08;
					km_na_cal.textContent = wynik_km_na_cal.toFixed(2);
					const km_na_cm = document.getElementById("km_na_cm");
					let wynik_km_na_cm = this.wartosc * 100000;
					km_na_cm.textContent = wynik_km_na_cm.toFixed(2);
					const km_na_mm = document.getElementById("km_na_mm");
					let wynik_km_na_mm = this.wartosc * 1000000;
					km_na_mm.textContent = wynik_km_na_mm.toFixed(2);


					const metry_na_mile = document.getElementById("metry_na_mile");
					let wynik_metry_na_mile = this.wartosc * 0.000621;
					metry_na_mile.textContent = wynik_metry_na_mile.toFixed(2);
					const metry_na_km = document.getElementById("metry_na_km");
					let wynik_metry_na_km = this.wartosc * 0.001;
					metry_na_km.textContent = wynik_metry_na_km.toFixed(2);
					const metry_na_st = document.getElementById("metry_na_st");
					let wynik_metry_na_st = this.wartosc * 3.28;
					metry_na_st.textContent = wynik_metry_na_st.toFixed(2);
					const metry_na_dm = document.getElementById("metry_na_dm");
					let wynik_metry_na_dm = this.wartosc * 10;
					metry_na_dm.textContent = wynik_metry_na_dm.toFixed(2);
					const metry_na_cal = document.getElementById("metry_na_cal");
					let wynik_metry_na_cal = this.wartosc * 39.37;
					metry_na_cal.textContent = wynik_metry_na_cal.toFixed(2);
					const metry_na_cm = document.getElementById("metry_na_cm");
					let wynik_metry_na_cm = this.wartosc * 100;
					metry_na_cm.textContent = wynik_metry_na_cm.toFixed(2);
					const metry_na_mm = document.getElementById("metry_na_mm");
					let wynik_metry_na_mm = this.wartosc * 1000;
					metry_na_mm.textContent = wynik_metry_na_mm.toFixed(2);


					const st_na_mile = document.getElementById("st_na_mile");
					let wynik_st_na_mile = this.wartosc * 0.000189;
					st_na_mile.textContent = wynik_st_na_mile.toFixed(2);
					const st_na_km = document.getElementById("st_na_km");
					let wynik_st_na_km = this.wartosc * 0.0003048;
					st_na_km.textContent = wynik_st_na_km.toFixed(2);
					const st_na_metry = document.getElementById("st_na_metry");
					let wynik_st_na_metry = this.wartosc * 0.3048;
					st_na_metry.textContent = wynik_st_na_metry.toFixed(2);
					const st_na_dm = document.getElementById("st_na_dm");
					let wynik_st_na_dm = this.wartosc * 3.048;
					st_na_dm.textContent = wynik_st_na_dm.toFixed(2);
					const st_na_cal = document.getElementById("st_na_cal");
					let wynik_st_na_cal = this.wartosc * 12;
					st_na_cal.textContent = wynik_st_na_cal.toFixed(2);
					const st_na_cm = document.getElementById("st_na_cm");
					let wynik_st_na_cm = this.wartosc * 30.48;
					st_na_cm.textContent = wynik_st_na_cm.toFixed(2);
					const st_na_mm = document.getElementById("st_na_mm");
					let wynik_st_na_mm = this.wartosc * 304.8;
					st_na_mm.textContent = wynik_st_na_mm.toFixed(2);


					const dm_na_mile = document.getElementById("dm_na_mile");
					let wynik_dm_na_mile = this.wartosc * 0.0000621;
					dm_na_mile.textContent = wynik_dm_na_mile.toFixed(2);
					const dm_na_km = document.getElementById("dm_na_km");
					let wynik_dm_na_km = this.wartosc * 0.0001;
					dm_na_km.textContent = wynik_dm_na_km.toFixed(2);
					const dm_na_metry = document.getElementById("dm_na_metry");
					let wynik_dm_na_metry = this.wartosc * 0.1;
					dm_na_metry.textContent = wynik_dm_na_metry.toFixed(2);
					const dm_na_st = document.getElementById("dm_na_st");
					let wynik_dm_na_st = this.wartosc * 0.328;
					dm_na_st.textContent = wynik_dm_na_st.toFixed(2);
					const dm_na_cal = document.getElementById("dm_na_cal");
					let wynik_dm_na_cal = this.wartosc * 3.937;
					dm_na_cal.textContent = wynik_dm_na_cal.toFixed(2);
					const dm_na_cm = document.getElementById("dm_na_cm");
					let wynik_dm_na_cm = this.wartosc * 10;
					dm_na_cm.textContent = wynik_dm_na_cm.toFixed(2);
					const dm_na_mm = document.getElementById("dm_na_mm");
					let wynik_dm_na_mm = this.wartosc * 100;
					dm_na_mm.textContent = wynik_dm_na_mm.toFixed(2);


					const cal_na_mile = document.getElementById("cal_na_mile");
					let wynik_cal_na_mile = this.wartosc * 0.0000157;
					cal_na_mile.textContent = wynik_cal_na_mile.toFixed(2);
					const cal_na_km = document.getElementById("cal_na_km");
					let wynik_cal_na_km = this.wartosc * 0.0000254;
					cal_na_km.textContent = wynik_cal_na_km.toFixed(2);
					const cal_na_metry = document.getElementById("cal_na_metry");
					let wynik_cal_na_metry = this.wartosc * 0.0254;
					cal_na_metry.textContent = wynik_cal_na_metry.toFixed(2);
					const cal_na_st = document.getElementById("cal_na_st");
					let wynik_cal_na_st = this.wartosc * 0.0833;
					cal_na_st.textContent = wynik_cal_na_st.toFixed(2);
					const cal_na_dm = document.getElementById("cal_na_dm");
					let wynik_cal_na_dm = this.wartosc * 0.254;
					cal_na_dm.textContent = wynik_cal_na_dm.toFixed(2);
					const cal_na_cm = document.getElementById("cal_na_cm");
					let wynik_cal_na_cm = this.wartosc * 2.54;
					cal_na_cm.textContent = wynik_cal_na_cm.toFixed(2);
					const cal_na_mm = document.getElementById("cal_na_mm");
					let wynik_cal_na_mm = this.wartosc * 25.4;
					cal_na_mm.textContent = wynik_cal_na_mm.toFixed(2);


					const cm_na_mile = document.getElementById("cm_na_mile");
					let wynik_cm_na_mile = this.wartosc * 0.00000621;
					cm_na_mile.textContent = wynik_cm_na_mile.toFixed(2);
					const cm_na_km = document.getElementById("cm_na_km");
					let wynik_cm_na_km = this.wartosc * 0.00001;
					cm_na_km.textContent = wynik_cm_na_km.toFixed(2);
					const cm_na_metry = document.getElementById("cm_na_metry");
					let wynik_cm_na_metry = this.wartosc * 0.01;
					cm_na_metry.textContent = wynik_cm_na_metry.toFixed(2);
					const cm_na_st = document.getElementById("cm_na_st");
					let wynik_cm_na_st = this.wartosc * 0.0328;
					cm_na_st.textContent = wynik_cm_na_st.toFixed(2);
					const cm_na_dm = document.getElementById("cm_na_dm");
					let wynik_cm_na_dm = this.wartosc * 0.1;
					cm_na_dm.textContent = wynik_cm_na_dm.toFixed(2);
					const cm_na_cal = document.getElementById("cm_na_cal");
					let wynik_cm_na_cal = this.wartosc * 0.3937;
					cm_na_cal.textContent = wynik_cm_na_cal.toFixed(2);
					const cm_na_mm = document.getElementById("cm_na_mm");
					let wynik_cm_na_mm = this.wartosc * 10;
					cm_na_mm.textContent = wynik_cm_na_mm.toFixed(2);


					const mm_na_mile = document.getElementById("mm_na_mile");
					let wynik_mm_na_mile = this.wartosc * 0.000000621;
					mm_na_mile.textContent = wynik_mm_na_mile.toFixed(2);
					const mm_na_km = document.getElementById("mm_na_km");
					let wynik_mm_na_km = this.wartosc * 0.000001;
					mm_na_km.textContent = wynik_mm_na_km.toFixed(2);
					const mm_na_metry = document.getElementById("mm_na_metry");
					let wynik_mm_na_metry = this.wartosc * 0.001;
					mm_na_metry.textContent = wynik_mm_na_metry.toFixed(2);
					const mm_na_st = document.getElementById("mm_na_st");
					let wynik_mm_na_st = this.wartosc * 0.00328;
					mm_na_st.textContent = wynik_mm_na_st.toFixed(2);
					const mm_na_dm = document.getElementById("mm_na_dm");
					let wynik_mm_na_dm = this.wartosc * 0.01;
					mm_na_dm.textContent = wynik_mm_na_dm.toFixed(2);
					const mm_na_cal = document.getElementById("mm_na_cal");
					let wynik_mm_na_cal = this.wartosc * 0.03937;
					mm_na_cal.textContent = wynik_mm_na_cal.toFixed(2);
					const mm_na_cm = document.getElementById("mm_na_cm");
					let wynik_mm_na_cm = this.wartosc * 0.1;
					mm_na_cm.textContent = wynik_mm_na_cm.toFixed(2);
				}
			}
		}

		let wykonaj = new oblicz(ile);
		wykonaj.wylicz();
	});
});