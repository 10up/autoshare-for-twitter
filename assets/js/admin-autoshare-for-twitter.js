( function ( $ ) {
	'use strict';

	// Dismiss migrate to Twitter API v2 notice
	$( function () {
		$( '.ast_notice' ).on( 'click', '.notice-dismiss', function () {
			const $notice = $( this ).parent( '.notice.is-dismissible' );
			const dismissUrl = $notice.attr( 'data-dismiss-url' );
			if ( dismissUrl ) {
				$.get( dismissUrl );
			}
		} );
	} );
} )( jQuery );
