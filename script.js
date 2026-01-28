const accordionItems=document.querySelectorAll('.accordion__qa')

accordionItems.forEach(item=>{
    const question=item.querySelector('.accordion__ques');

    question.addEventListener('click',()=>{
        item.classList.toggle('active')
    })
})