angular.module('pokedexApp')
    .filter('trwFilter', function(){
        return function(input){
            var output = input.replace(/[aeiou]/gi, '');
            return output;
        }
    })
