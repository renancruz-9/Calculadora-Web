function criaCalculadora(){
    return {
        display: document.querySelector('.display'),
        btnCLear: document.querySelector('.btn-clear'),


        clear(){
            this.display.value = '  '
            //o valor d edisplay vai para nada

        },

        apagaUm(){
            this.display.value = this.display.value.slice(0, - 1)
            //aqui ´para apagar um so 0 , - 1 é o tamanho da string - 1
        },

        inicia(){
            //funcao que chama as outras 
            this.cliqueBotoes()
            this.pressionaEnter()
        },

        pressionaEnter(){

            this.display.addEventListener('keyup' , e => {
                // Caso a tecla seja igual enter realisa a conta
                if(e.keyCode === 13)
                    this.realizaConta()

            })
        },

        realizaConta(){
            let conta = this.display.value

            try{
                conta = eval(conta)
                //eval vai ler como js ou seja 5+5 = 10

                if(!conta){
                    //caso nao seja uma conta alertara
                    alert('Conta Invalida!')
                    return 
                }

                this.display.value = String(conta)
                //o sisplay . value vira a conta em frma de string caso a conta seja valida
            }catch(e){
                alert('conta invalida')
            }
        },


        

        cliqueBotoes(){
            //quando usamos arrow function o this sempre sera o criador de tudo ja a normal vai para quem chamou
            //this -> calculadora
            document.addEventListener('click' , function(e) {
                //aqui o this é o document

                const el = e.target

                if(el.classList.contains('btn-num')) {
                    //caso tenha a classe de btn num 
                    this.btnParaDisplay(el.innerText)
                    //ele ira receber o txt de elemento
                }


                if(el.classList.contains('btn-clear')){
                    this.clear()
                    //caso o botao clicado seja o c use a function clear
                }

                if(el.classList.contains('btn-del')){
                    this.apagaUm()
                }

                if(el.classList.contains('btn-eq')){
                    //botao de igual
                    this.realizaConta()
                }


            }.bind(this))
            //aqui alterei meu this para o original e nao document
        },

        btnParaDisplay(valor) {
            this.display.value += valor
            //para acrecentar sempre o valor
        }

    }
}

const calculadora = criaCalculadora()

calculadora.inicia()