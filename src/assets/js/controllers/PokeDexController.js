angular.module('pokedexApp')
.controller('PokeDexController', PokeDexController);

PokeDexController.$inject = ['TrwApiFactory']

function PokeDexController(TrwApiFactory){
    var vm = this;
    vm.searchText = '';
    vm.pkmList = [];
    /*vm.pkmList = [
        {name: 'bulbasaur', number: '001'},
        {name: 'pikachu', number: '025'},
        {name: 'mew', number: '151'},
        {name: 'chikorita', number: '152'},
        {name: 'celebi', number: '251'}
    ];*/

    if(TrwApiFactory.pkmList.length){
       vm.pkmList = TrwApiFactory.pkmList;
    }else{
        TrwApiFactory.listAll()
            .then(pkmList => {
                vm.pkmList = pkmList;
            })
    }
}