angular.module('pokedexApp').component('pokeListItemComponent', {
    templateUrl: './assets/js/components/PokeListItem/PokeListItemComponent.html',
    controller: PokeListItemController,
    bindings: {
        pkm: '='
    }
})

function PokeListItemController(){

}
