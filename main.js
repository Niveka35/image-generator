const input=document.getElementById('input');
const submit=document.getElementById('submit');
const outpt=document.getElementById('results');
const showmorebtn=document.getElementById('showmorebtn');
const accesskey="KsM98mPhS4gHx_gjN-vYKZ7hHikyHyOUJxol1sfJy20";
let page=1;
async function search(){
    
    let keyword=input.value;
    const url=`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;
    const response=await fetch(url);
    const data=await response.json();
    
    if(page===1){
        outpt.innerHTML="";
    }
    const results=data.results;
    results.map(result=>{
    const img=document.createElement('img');
    img.src=result.urls.small;
    const anchor=document.createElement('a');
    anchor.href=result.links.html;
    anchor.target="_blank";
    anchor.appendChild(img);
    outpt.appendChild(anchor);
    showmorebtn.style.display="block";
})};

submit.addEventListener("click",(e)=>{
    e.preventDefault();
    page=1;
    search();
});
showmorebtn.addEventListener("click",(e)=>{
    page++;
    search();
});