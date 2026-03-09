var wms_layers = [];

var format_limitearrondissement_0 = new ol.format.GeoJSON();
var features_limitearrondissement_0 = format_limitearrondissement_0.readFeatures(json_limitearrondissement_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_limitearrondissement_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_limitearrondissement_0.addFeatures(features_limitearrondissement_0);
var lyr_limitearrondissement_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_limitearrondissement_0, 
                style: style_limitearrondissement_0,
                popuplayertitle: 'limite arrondissement',
                interactive: true,
                title: '<img src="styles/legend/limitearrondissement_0.png" /> limite arrondissement'
            });
var format_limitearr4_1 = new ol.format.GeoJSON();
var features_limitearr4_1 = format_limitearr4_1.readFeatures(json_limitearr4_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_limitearr4_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_limitearr4_1.addFeatures(features_limitearr4_1);
var lyr_limitearr4_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_limitearr4_1, 
                style: style_limitearr4_1,
                popuplayertitle: 'limite arr4',
                interactive: true,
                title: '<img src="styles/legend/limitearr4_1.png" /> limite arr4'
            });
var format_infrastructure_2 = new ol.format.GeoJSON();
var features_infrastructure_2 = format_infrastructure_2.readFeatures(json_infrastructure_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_infrastructure_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_infrastructure_2.addFeatures(features_infrastructure_2);
var lyr_infrastructure_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_infrastructure_2, 
                style: style_infrastructure_2,
                popuplayertitle: 'infrastructure',
                interactive: true,
                title: '<img src="styles/legend/infrastructure_2.png" /> infrastructure'
            });
var format_station_3 = new ol.format.GeoJSON();
var features_station_3 = format_station_3.readFeatures(json_station_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_station_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_station_3.addFeatures(features_station_3);
var lyr_station_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_station_3, 
                style: style_station_3,
                popuplayertitle: 'station',
                interactive: true,
                title: '<img src="styles/legend/station_3.png" /> station'
            });
var format_parcelle_4 = new ol.format.GeoJSON();
var features_parcelle_4 = format_parcelle_4.readFeatures(json_parcelle_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parcelle_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parcelle_4.addFeatures(features_parcelle_4);
var lyr_parcelle_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parcelle_4, 
                style: style_parcelle_4,
                popuplayertitle: 'parcelle',
                interactive: true,
                title: '<img src="styles/legend/parcelle_4.png" /> parcelle'
            });
var format_planeau_5 = new ol.format.GeoJSON();
var features_planeau_5 = format_planeau_5.readFeatures(json_planeau_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_planeau_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_planeau_5.addFeatures(features_planeau_5);
var lyr_planeau_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_planeau_5, 
                style: style_planeau_5,
                popuplayertitle: 'plan eau',
                interactive: true,
                title: '<img src="styles/legend/planeau_5.png" /> plan eau'
            });
var format_route_6 = new ol.format.GeoJSON();
var features_route_6 = format_route_6.readFeatures(json_route_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_route_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_route_6.addFeatures(features_route_6);
var lyr_route_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_route_6, 
                style: style_route_6,
                popuplayertitle: 'route',
                interactive: true,
                title: '<img src="styles/legend/route_6.png" /> route'
            });

lyr_limitearrondissement_0.setVisible(true);lyr_limitearr4_1.setVisible(true);lyr_infrastructure_2.setVisible(true);lyr_station_3.setVisible(true);lyr_parcelle_4.setVisible(true);lyr_planeau_5.setVisible(true);lyr_route_6.setVisible(true);
var layersList = [lyr_limitearrondissement_0,lyr_limitearr4_1,lyr_infrastructure_2,lyr_station_3,lyr_parcelle_4,lyr_planeau_5,lyr_route_6];
lyr_limitearrondissement_0.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ARROND_L': 'ARROND_L', 'ARROND_C': 'ARROND_C', 'ARROND_L_A': 'ARROND_L_A', 'DENSITE': 'DENSITE', 'Z_PROJET_C': 'Z_PROJET_C', 'pop': 'pop', 'km': 'km', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_limitearr4_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ARROND_L': 'ARROND_L', 'ARROND_C': 'ARROND_C', 'ARROND_L_A': 'ARROND_L_A', 'DENSITE': 'DENSITE', 'Z_PROJET_C': 'Z_PROJET_C', 'pop': 'pop', 'km': 'km', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_infrastructure_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_station_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_parcelle_4.set('fieldAliases', {'id': 'id', 'parcelle': 'parcelle', 'proprio': 'proprio', });
lyr_planeau_5.set('fieldAliases', {'id': 'id', 'eau': 'eau', });
lyr_route_6.set('fieldAliases', {'fid': 'fid', 'NUM_ROUTE': 'NUM_ROUTE', 'TYPE': 'TYPE', 'CL_ADMIN': 'CL_ADMIN', 'REVETEMENT': 'REVETEMENT', 'PRATICAB': 'PRATICAB', 'CHAUSSEE_S': 'CHAUSSEE_S', 'VOIE_LOCAL': 'VOIE_LOCAL', 'FRANCHISST': 'FRANCHISST', 'SOURCE': 'SOURCE', 'SHAPE_LENG': 'SHAPE_LENG', });
lyr_limitearrondissement_0.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ARROND_L': 'TextEdit', 'ARROND_C': 'TextEdit', 'ARROND_L_A': 'TextEdit', 'DENSITE': 'TextEdit', 'Z_PROJET_C': 'TextEdit', 'pop': 'TextEdit', 'km': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_limitearr4_1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ARROND_L': 'TextEdit', 'ARROND_C': 'TextEdit', 'ARROND_L_A': 'TextEdit', 'DENSITE': 'TextEdit', 'Z_PROJET_C': 'TextEdit', 'pop': 'TextEdit', 'km': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_infrastructure_2.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_station_3.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', });
lyr_parcelle_4.set('fieldImages', {'id': 'TextEdit', 'parcelle': 'TextEdit', 'proprio': 'TextEdit', });
lyr_planeau_5.set('fieldImages', {'id': 'TextEdit', 'eau': 'TextEdit', });
lyr_route_6.set('fieldImages', {'fid': '', 'NUM_ROUTE': '', 'TYPE': '', 'CL_ADMIN': '', 'REVETEMENT': '', 'PRATICAB': '', 'CHAUSSEE_S': '', 'VOIE_LOCAL': '', 'FRANCHISST': '', 'SOURCE': '', 'SHAPE_LENG': '', });
lyr_limitearrondissement_0.set('fieldLabels', {'OBJECTID_1': 'header label - always visible', 'ARROND_L': 'header label - always visible', 'ARROND_C': 'header label - always visible', 'ARROND_L_A': 'header label - always visible', 'DENSITE': 'no label', 'Z_PROJET_C': 'header label - always visible', 'pop': 'no label', 'km': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_limitearr4_1.set('fieldLabels', {'OBJECTID_1': 'header label - always visible', 'ARROND_L': 'header label - always visible', 'ARROND_C': 'header label - always visible', 'ARROND_L_A': 'header label - always visible', 'DENSITE': 'header label - always visible', 'Z_PROJET_C': 'header label - always visible', 'pop': 'no label', 'km': 'no label', 'Shape_Leng': 'header label - always visible', 'Shape_Area': 'header label - always visible', });
lyr_infrastructure_2.set('fieldLabels', {'fid': 'header label - always visible', 'osm_id': 'header label - always visible', 'code': 'no label', 'fclass': 'header label - always visible', 'name': 'header label - always visible', });
lyr_station_3.set('fieldLabels', {'fid': 'header label - always visible', 'osm_id': 'inline label - always visible', 'code': 'no label', 'fclass': 'header label - always visible', 'name': 'header label - always visible', });
lyr_parcelle_4.set('fieldLabels', {'id': 'header label - always visible', 'parcelle': 'header label - always visible', 'proprio': 'header label - always visible', });
lyr_planeau_5.set('fieldLabels', {'id': 'header label - always visible', 'eau': 'no label', });
lyr_route_6.set('fieldLabels', {'fid': 'header label - always visible', 'NUM_ROUTE': 'no label', 'TYPE': 'no label', 'CL_ADMIN': 'header label - always visible', 'REVETEMENT': 'no label', 'PRATICAB': 'no label', 'CHAUSSEE_S': 'no label', 'VOIE_LOCAL': 'no label', 'FRANCHISST': 'no label', 'SOURCE': 'no label', 'SHAPE_LENG': 'no label', });
lyr_route_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});