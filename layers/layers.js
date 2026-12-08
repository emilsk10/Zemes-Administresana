var wms_layers = [];

var format_KKParcelPart_0 = new ol.format.GeoJSON();
var features_KKParcelPart_0 = format_KKParcelPart_0.readFeatures(json_KKParcelPart_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKParcelPart_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKParcelPart_0.addFeatures(features_KKParcelPart_0);
var lyr_KKParcelPart_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKParcelPart_0, 
                style: style_KKParcelPart_0,
                popuplayertitle: 'KKParcelPart',
                interactive: true,
                title: '<img src="styles/legend/KKParcelPart_0.png" /> KKParcelPart'
            });
var format_KKWayRestriction_1 = new ol.format.GeoJSON();
var features_KKWayRestriction_1 = format_KKWayRestriction_1.readFeatures(json_KKWayRestriction_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKWayRestriction_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKWayRestriction_1.addFeatures(features_KKWayRestriction_1);
var lyr_KKWayRestriction_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKWayRestriction_1, 
                style: style_KKWayRestriction_1,
                popuplayertitle: 'KKWayRestriction',
                interactive: true,
                title: '<img src="styles/legend/KKWayRestriction_1.png" /> KKWayRestriction'
            });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KKBuilding_3 = new ol.format.GeoJSON();
var features_KKBuilding_3 = format_KKBuilding_3.readFeatures(json_KKBuilding_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKBuilding_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKBuilding_3.addFeatures(features_KKBuilding_3);
var lyr_KKBuilding_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKBuilding_3, 
                style: style_KKBuilding_3,
                popuplayertitle: 'KKBuilding',
                interactive: true,
                title: '<img src="styles/legend/KKBuilding_3.png" /> KKBuilding'
            });
var format_KKEngineeringStructurePoly_4 = new ol.format.GeoJSON();
var features_KKEngineeringStructurePoly_4 = format_KKEngineeringStructurePoly_4.readFeatures(json_KKEngineeringStructurePoly_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKEngineeringStructurePoly_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKEngineeringStructurePoly_4.addFeatures(features_KKEngineeringStructurePoly_4);
var lyr_KKEngineeringStructurePoly_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKEngineeringStructurePoly_4, 
                style: style_KKEngineeringStructurePoly_4,
                popuplayertitle: 'KKEngineeringStructurePoly',
                interactive: true,
                title: '<img src="styles/legend/KKEngineeringStructurePoly_4.png" /> KKEngineeringStructurePoly'
            });
var format_KKParcel_5 = new ol.format.GeoJSON();
var features_KKParcel_5 = format_KKParcel_5.readFeatures(json_KKParcel_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKParcel_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKParcel_5.addFeatures(features_KKParcel_5);
var lyr_KKParcel_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKParcel_5, 
                style: style_KKParcel_5,
                popuplayertitle: 'KKParcel',
                interactive: true,
                title: '<img src="styles/legend/KKParcel_5.png" /> KKParcel'
            });
var format_KKParcelBorderPoint_6 = new ol.format.GeoJSON();
var features_KKParcelBorderPoint_6 = format_KKParcelBorderPoint_6.readFeatures(json_KKParcelBorderPoint_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KKParcelBorderPoint_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KKParcelBorderPoint_6.addFeatures(features_KKParcelBorderPoint_6);
var lyr_KKParcelBorderPoint_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KKParcelBorderPoint_6, 
                style: style_KKParcelBorderPoint_6,
                popuplayertitle: 'KKParcelBorderPoint',
                interactive: true,
                title: '<img src="styles/legend/KKParcelBorderPoint_6.png" /> KKParcelBorderPoint'
            });

lyr_KKParcelPart_0.setVisible(true);lyr_KKWayRestriction_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_KKBuilding_3.setVisible(true);lyr_KKEngineeringStructurePoly_4.setVisible(true);lyr_KKParcel_5.setVisible(true);lyr_KKParcelBorderPoint_6.setVisible(true);
var layersList = [lyr_KKParcelPart_0,lyr_KKWayRestriction_1,lyr_GoogleSatellite_2,lyr_KKBuilding_3,lyr_KKEngineeringStructurePoly_4,lyr_KKParcel_5,lyr_KKParcelBorderPoint_6];
lyr_KKParcelPart_0.set('fieldAliases', {'CODE': 'CODE', 'OBJECTCODE': 'OBJECTCODE', 'PARCELCODE': 'PARCELCODE', 'GROUP_CODE': 'GROUP_CODE', 'AREA_SCALE': 'AREA_SCALE', });
lyr_KKWayRestriction_1.set('fieldAliases', {'CODE': 'CODE', 'OBJECTCODE': 'OBJECTCODE', 'PARCELCODE': 'PARCELCODE', 'AREA_SCALE': 'AREA_SCALE', 'GROUP_CODE': 'GROUP_CODE', });
lyr_KKBuilding_3.set('fieldAliases', {'CODE': 'CODE', 'OBJECTCODE': 'OBJECTCODE', 'PARCELCODE': 'PARCELCODE', 'AREA_SCALE': 'AREA_SCALE', 'GROUP_CODE': 'GROUP_CODE', });
lyr_KKEngineeringStructurePoly_4.set('fieldAliases', {'CODE': 'CODE', 'OBJECTCODE': 'OBJECTCODE', 'PARCELCODE': 'PARCELCODE', 'GROUP_CODE': 'GROUP_CODE', 'AREA_SCALE': 'AREA_SCALE', });
lyr_KKParcel_5.set('fieldAliases', {'CODE': 'CODE', 'GEOM_ACT_D': 'GEOM_ACT_D', 'OBJECTCODE': 'OBJECTCODE', 'AREA_SCALE': 'AREA_SCALE', 'GROUP_CODE': 'GROUP_CODE', });
lyr_KKParcelBorderPoint_6.set('fieldAliases', {'OBJECTCODE': 'OBJECTCODE', 'GROUP_CODE': 'GROUP_CODE', });
lyr_KKParcelPart_0.set('fieldImages', {'CODE': '', 'OBJECTCODE': '', 'PARCELCODE': '', 'GROUP_CODE': '', 'AREA_SCALE': '', });
lyr_KKWayRestriction_1.set('fieldImages', {'CODE': '', 'OBJECTCODE': '', 'PARCELCODE': '', 'AREA_SCALE': '', 'GROUP_CODE': '', });
lyr_KKBuilding_3.set('fieldImages', {'CODE': '', 'OBJECTCODE': '', 'PARCELCODE': '', 'AREA_SCALE': '', 'GROUP_CODE': '', });
lyr_KKEngineeringStructurePoly_4.set('fieldImages', {'CODE': '', 'OBJECTCODE': '', 'PARCELCODE': '', 'GROUP_CODE': '', 'AREA_SCALE': '', });
lyr_KKParcel_5.set('fieldImages', {'CODE': '', 'GEOM_ACT_D': '', 'OBJECTCODE': '', 'AREA_SCALE': '', 'GROUP_CODE': '', });
lyr_KKParcelBorderPoint_6.set('fieldImages', {'OBJECTCODE': '', 'GROUP_CODE': '', });
lyr_KKParcelPart_0.set('fieldLabels', {'CODE': 'no label', 'OBJECTCODE': 'no label', 'PARCELCODE': 'no label', 'GROUP_CODE': 'no label', 'AREA_SCALE': 'no label', });
lyr_KKWayRestriction_1.set('fieldLabels', {'CODE': 'no label', 'OBJECTCODE': 'no label', 'PARCELCODE': 'no label', 'AREA_SCALE': 'no label', 'GROUP_CODE': 'no label', });
lyr_KKBuilding_3.set('fieldLabels', {'CODE': 'no label', 'OBJECTCODE': 'no label', 'PARCELCODE': 'no label', 'AREA_SCALE': 'no label', 'GROUP_CODE': 'no label', });
lyr_KKEngineeringStructurePoly_4.set('fieldLabels', {'CODE': 'no label', 'OBJECTCODE': 'no label', 'PARCELCODE': 'no label', 'GROUP_CODE': 'no label', 'AREA_SCALE': 'no label', });
lyr_KKParcel_5.set('fieldLabels', {'CODE': 'no label', 'GEOM_ACT_D': 'no label', 'OBJECTCODE': 'no label', 'AREA_SCALE': 'no label', 'GROUP_CODE': 'no label', });
lyr_KKParcelBorderPoint_6.set('fieldLabels', {'OBJECTCODE': 'no label', 'GROUP_CODE': 'no label', });
lyr_KKParcelBorderPoint_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});