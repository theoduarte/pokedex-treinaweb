angular.module('pokedexApp').component('inputTextCounter', {
    templateUrl: './assets/js/components/InputTextCounter/inputTextCounter.html',
    controller: InputTextCounterController
})

function InputTextCounterController(){
    var vm = this;
    this.text = 'TreinaWeb';
}
