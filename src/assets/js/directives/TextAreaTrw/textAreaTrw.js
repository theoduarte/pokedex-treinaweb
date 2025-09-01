angular.module('pokedexApp').directive('textAreaTrw', function(){
    return {
        restrict: 'E',
        templateUrl: './assets/js/directives/TextAreaTrw/textAreaTrw.html',
        scope: {
            text: '=',
            myFunc: '&'
        },
        link: function(scope, elem, attrs){
            var vm = scope;

            vm.onChange = function(){
                console.log('Function from Component', vm.text);
                // chama a função do pai passando a variável "value"
                vm.myFunc({ value: vm.text });
            }
        }
    }
})