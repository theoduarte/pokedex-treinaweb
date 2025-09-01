angular.module('pokedexApp').directive('bgTreinaweb', function(){
    return {
        restrict: 'A',
        link: function(scope, elem, attrs){
            var vm = scope;

            elem[0].style.backgroundColor = '#cccccc';
        }
    }
})