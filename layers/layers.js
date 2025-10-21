var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_aaaa_1 = new ol.format.GeoJSON();
var features_aaaa_1 = format_aaaa_1.readFeatures(json_aaaa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aaaa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aaaa_1.addFeatures(features_aaaa_1);
var lyr_aaaa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aaaa_1, 
                style: style_aaaa_1,
                popuplayertitle: 'aaaa',
                interactive: true,
                title: '<img src="styles/legend/aaaa_1.png" /> aaaa'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_aaaa_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_aaaa_1];
lyr_aaaa_1.set('fieldAliases', {'ตารางแสดงค่าพิกัด ตำแหน่งที่ตั้งสวนป่า ขององค์การอุตสาหกรรมป่าไม้': 'ตารางแสดงค่าพิกัด ตำแหน่งที่ตั้งสวนป่า ขององค์การอุตสาหกรรมป่าไม้', 'field_2': 'field_2', 'field_3': 'field_3', 'field_4': 'field_4', 'field_5': 'field_5', });
lyr_aaaa_1.set('fieldImages', {'ตารางแสดงค่าพิกัด ตำแหน่งที่ตั้งสวนป่า ขององค์การอุตสาหกรรมป่าไม้': '', 'field_2': '', 'field_3': '', 'field_4': '', 'field_5': '', });
lyr_aaaa_1.set('fieldLabels', {'ตารางแสดงค่าพิกัด ตำแหน่งที่ตั้งสวนป่า ขององค์การอุตสาหกรรมป่าไม้': 'no label', 'field_2': 'no label', 'field_3': 'no label', 'field_4': 'no label', 'field_5': 'no label', });
lyr_aaaa_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});