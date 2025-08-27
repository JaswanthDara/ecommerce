function openSearch() {
            document.getElementById("myOverlay").style.display = "block";
        }
        function closeSearch() {
            document.getElementById("myOverlay").style.display = "none";
        }
		
		$(document).ready(function(){
		            $("#hide").click(function(){
		                $("p").hide(1000);
		            });
		            $("#show").click(function(){
		                $("ul").show(1000);
		            });
		        });
				
				$ = function(id) {
				            return document.getElementById(id);
				        }
				        var show = function(id) {
				            $(id).style.display ='block';
				        }
				        var hide = function(id) {
				            $(id).style.display ='none';
				        }