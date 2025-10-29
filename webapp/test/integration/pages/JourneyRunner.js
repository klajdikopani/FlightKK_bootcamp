sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"flightkk/test/integration/pages/FlightKKList",
	"flightkk/test/integration/pages/FlightKKObjectPage",
	"flightkk/test/integration/pages/DetailsKKObjectPage"
], function (JourneyRunner, FlightKKList, FlightKKObjectPage, DetailsKKObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('flightkk') + '/test/flp.html#app-preview',
        pages: {
			onTheFlightKKList: FlightKKList,
			onTheFlightKKObjectPage: FlightKKObjectPage,
			onTheDetailsKKObjectPage: DetailsKKObjectPage
        },
        async: true
    });

    return runner;
});

