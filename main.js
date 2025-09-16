let persona = {
    nome : 'Jacopo',
    cognome : 'Calabrese',
    età : 27,
    salutare : function(){
        console.log(`Ciao, mi chiamo ${this.nome} e ho ${this.età} anni`);
        
}
};

persona.salutare();