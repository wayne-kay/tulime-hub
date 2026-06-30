import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
        const selectedProduct = null
        const cartItems = []
        const products= {
            0:{
                id: 1,
                name: "Tomato",
                category: "Fruit",
                price: 200,
                availability: true,
                image: 'tomato.jpg'
            },
            1:{
                id: 2,
                name: "Potato",
                category: "Vegetable",
                price: 150,
                availability: true,
                image: 'potato.jpg'
            },
            2:{
                id: 3,
                name: "Onion",
                category: "Vegetable",
                price: 120,
                availability: true,
                image: 'onions.jpg'
            },
            3:{
                id: 4,
                name: "Apple",
                category: "Fruit",
                price: 300,
                availability: true,
                image: 'apple.jpg'
            },
            4:{
                id: 5,
                name: "Banana",
                category: "Fruit",
                price: 180,
                availability: false,
                image: 'banana.jpg'
            },
            5:{
                id: 6,
                name: "Carrot",
                category: "Vegetable",
                price: 140,
                availability: true,
                image: 'carrot.jpg'
            },
            6:{
                id: 7,
                name: "Cabbage",
                category: "Vegetable",
                price: 220,
                availability: true,
                image: 'cabbage.jpg'
            },
            7:{
                id: 8,
                name: "Mango",
                category: "Fruit",
                price: 450,
                availability: false,
                image: 'mango.jpg'
            },
            8:{
                id: 9,
                name: "Orange",
                category: "Fruit",
                price: 260,
                availability: true,
                image: 'orange.jpg'
            },
            9:{
                id: 10,
                name: "Pineapple",
                category: "Fruit",
                price: 500,
                availability: true,
                image: 'pineapple.jpg'
            },
            10:{
                id: 11,
                name: "Spinach",
                category: "Vegetable",
                price: 130,
                availability: true,
                image: 'spinach.jpg'
            },
            11:{
                id: 12,
                name: "Broccoli",
                category: "Vegetable",
                price: 280,
                availability: false,
                image: 'broccoli.jpg'
            },
            12:{
                id: 13,
                name: "Cucumber",
                category: "Vegetable",
                price: 160,
                availability: true,
                image: 'cucumber.jpg'
            },
            13:{
                id: 14,
                name: "Watermelon",
                category: "Fruit",
                price: 600,
                availability: true,
                image: 'watermelon.jpg'
            },
            14:{
                id: 15,
                name: "Green Pepper",
                category: "Vegetable",
                price: 210,
                availability: true,
                image: 'green-pepper.jpg'
            },
            15:{
                id: 16,
                name: "Avocado",
                category: "Fruit",
                price: 190,
                availability: true,
                image: 'avocado.jpg'
            },
            16:{
                id: 17,
                name: "Coriander",
                category: "Vegetable",
                price: 90,
                availability: true,
                image: 'coriander.jpg'
            }
        }
        
        return{
            products, selectedProduct, cartItems
        }
   },
   actions:{
        updateSelectedProduct(productId){
            this.selectedProduct = Object.values(this.products).find(
                (product) => product.id === productId
            ) || null
        },
        addToCart(product){
            if (!product || !product.id) {
                return
            }

            const existingItem = this.cartItems.find((item) => item.id === product.id)
            if (existingItem) {
                existingItem.quantity += 1
                return
            }

            this.cartItems.push({
                ...product,
                quantity: 1
            })
        },
        clearCart(){
            this.cartItems = []
        }
   },
   persist: true,
})