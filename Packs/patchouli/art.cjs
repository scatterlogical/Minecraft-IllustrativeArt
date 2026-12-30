module.exports=kit=>{
 const f=require('../../Workshop/stamps.cjs')(kit)
 const {book}=f
 const {t, l, r, v, y, u, h}=f.c

 const art={
  'item/book_blue':()=>
   book(u),
  'item/book_brown':()=>
   book(h),
  'item/book_cyan':()=>
   book(t),
  'item/book_gray':()=>
   book(y),
  'item/book_green':()=>
   book(l),
  'item/book_purple':()=>
   book(v),
  'item/book_red':()=>
   book(r),
 }
 return key=>art[key]?.()
}
