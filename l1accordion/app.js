const getacctitles = document.getElementsByClassName('acctitle');
// console.log(getacctitles); //HTML Collection
const getactivecontents = document.querySelectorAll('.acccontent');
// console.log(getcontents); //NodeList

// console.log(getacctitles.length); //4

// console.log(getacctitles[0]);
// console.log(getacctitles[1]);
// console.log(getacctitles[2]);
// console.log(getacctitles[3]);

for(var x=0; x < getacctitles.length;x++){
	// console.log(x); //0 to 3
	// console.log(getacctitles[x]);
// for loop ရဲ့  x က  addEventListener ထိပါမလာ 
	getacctitles[x].addEventListener('click',function(e){

		//console.log('hay');
		// console.log(x); //4
		// console.log(getacctitles[x]); //undefined

		// console.log(e);
		// console.log(e.target); //current h1
		// console.log(this);

		// e.target.classList.toggle('active');
		this.classList.toggle('active'); //တိုက်ရိုက် element ပဲခေါ်ရ

					  //  acctitle  acccontent
		const getcontent = this.nextElementSibling;
		// console.log(getcontent);
		// console.log(getcontent.scrollHeight+"px");
												// original height
		// getcontent.style.height = getcontent.scrollHeight+"px";

		// toggle style ရေး
		if(getcontent.style.height){
			//remove (0 ပေးလို့မရ 0 ပေးရင် ့ height ရှိတယ်လို့သတ်မှတ်ထားလို့)
			getcontent.style.height = null; //beware can't set 0
		}else{
			//add                                   array ပဲထွက်လာ/သူ့ height အတိုင်းရအောင်လို့ scrollheight သုံး px နဲ့ထွက်အောင်လို့  px သုံး
			getcontent.style.height = getcontent.scrollHeight+"px";
		}

	});

	// active ပါတဲ့ဟာပဲအလုပ်လုပ်
	if(getacctitles[x].classList.contains('active')){
		getactivecontents[x].style.height = getactivecontents[x].scrollHeight+"px";
	}
}
