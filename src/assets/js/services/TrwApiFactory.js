angular.module('pokedexApp').factory('TrwApiFactory',  TrwApiFactory);

TrwApiFactory.$infect = ['$http']

function TrwApiFactory($http) {
    return {
        get url() {
          return 'https://dev.treinaweb.com.br/pokeapi/'
        },
        /*pkmList: [
            {name: 'bulbasaur', number: 1},
            {name: 'pikachu', number: 25},
            {name: 'mew', number: 151},
            {name: 'chikorita', number: 152},
            {name: 'celebi', number: 251}
        ],*/
        pkmList: [],
        listAll: function () {
            return $http.get(`${this.url}pokedex/1`)
                .then(response => response.data.pokemon)
                .then(pkmList => {
                    return pkmList.map(pokemon => {
                        pokemon.number = this.getNumberFromURL(pokemon.resource_uri);
                        // console.log(pokemon);
                        return pokemon;
                    })
                    .filter(pokemon => pokemon.number <= 100)
                    .sort((a, b) => (a.number > b.number ? 1 : -1))
                })
                .then(pkmList => {
                    this.pkmList = pkmList;
                    return pkmList;
                })
        },
        getNumberFromURL: function (url) {
            return parseInt(url.replace(/.*\/(\d+)\/$/, '$1'));
        }
    }
}