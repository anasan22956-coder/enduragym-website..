        showstock = [
            {
                name: "BLACK HOODIE ENDURAGYM",
                img: "img/product-enduragym/ฮู้ดดำ.jpg"
            },
            {
                name: "BLACK LONG-SLEEVED SHIRT ENDURAGYM",
                img: "img/product-enduragym/เเขนยาวดำ.jpg"
            },
            {
                name: "BLACK SHORT-SLEEVED SHIRT ENDURAGYM",
                img: "img/product-enduragym/เเขนสั้นดำ.jpg"
            }
        ]
        showstock2 = [
            {
                name: "RED HOODIE ENDURAGYM",
                img: "img/product-enduragym/ฮู้ดเเเดง.jpg"
            },
            {
                name: "RED LONG-SLEEVED SHIRT ENDURAGYM",
                img: "img/product-enduragym/เเขนยาวเเดง.jpg"
            },
            {
                name: "RED SHORT-SLEEVED SHIRT ENDURAGYM",
                img: "img/product-enduragym/เเขนสั้นเเดง.jpg"
            }
        ]
        
        function clickstock(index) {
            document.getElementById("name-collection").textContent = showstock[index].name;
            document.getElementById("black-hood").src = showstock[index].img;
        }
         function clickstock2(index) {
            document.getElementById("name-collectionrad").textContent = showstock2[index].name;
            document.getElementById("rad-hood").src = showstock2[index].img;
        }
        

        const opencart= document.getElementById("opencart");
        const cart= document.getElementById("cart");
        const cartitem= document.getElementById("cartitem");
        const cartprice= document.getElementById("cartprice");
        const closecart= document.getElementById("closecart");
        const cartcount = document.getElementById("cartcount");
        /*เปิด*/
        opencart.addEventListener("click", () => {
            cart.classList.add("open");
        }
        )
        /*ปิด*/
        closecart.addEventListener("click", () => {
            cart.classList.remove("open");
        })
        /*สต๊อกเก็บข้อมูล*/
        let setcart=[];
        
        /*เพิ่มตะกร้า*/
        function addtocart(button){
            const product = button.closest('.product');
            const img = product.querySelector('img').src;
            const name = product.querySelector('h1').innerText;
            const pricetext = product.querySelector('h2').innerText;
            const price = parseInt(pricetext.replace(/\D/g,""));
            const size = product.querySelector('.size').value;

            const item = { img, name, price, size, };
            setcart.push(item);
            updatecart();
            
        }
        /*อัพเดตตะกร้าน่ะจ๊ะ*/
        function updatecart() {
            cartitem.innerHTML="";
            let total = 0;

            setcart.forEach((item , index) => {
            total += item.price;

            const div = document.createElement('div');
            div.classList.add('cart-item');
            div.innerHTML = `
                    <img src="${item.img}">
                    <div>
                         ${item.name} (ไซส์ ${item.size})<br>${item.price} บาท
                    </div>
                    <button onclick="removeItem(${index})">ลบ</button>
                `;
                cartitem.appendChild(div);
               });

               cartprice.innerHTML =`<strong>ราคารวม: ${total} บาท</strong>`;
               cartcount.innerText = setcart.length;
        }
        // ลบสินค้า
        function removeItem (index) {
            setcart.splice(index, 1);
            updatecart();
        }