var wms_layers = [];


        var lyr_GoogleSateliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satelite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelite_1 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_3 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_CitraDuniaEsri_4 = new ol.layer.Tile({
            'title': 'Citra Dunia Esri',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PenggunaanLahan_5 = new ol.format.GeoJSON();
var features_PenggunaanLahan_5 = format_PenggunaanLahan_5.readFeatures(json_PenggunaanLahan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahan_5.addFeatures(features_PenggunaanLahan_5);
var lyr_PenggunaanLahan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahan_5, 
                style: style_PenggunaanLahan_5,
                popuplayertitle: 'Penggunaan Lahan',
                interactive: false,
    title: 'Penggunaan Lahan<br />\
    <img src="styles/legend/PenggunaanLahan_5_0.png" /> Pepohonan<br />\
    <img src="styles/legend/PenggunaanLahan_5_1.png" /> Permukiman<br />' });
var format_Jalan_6 = new ol.format.GeoJSON();
var features_Jalan_6 = format_Jalan_6.readFeatures(json_Jalan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_6.addFeatures(features_Jalan_6);
var lyr_Jalan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_6, 
                style: style_Jalan_6,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_6.png" /> Jalan'
            });
var format_BGbatas_desa_7 = new ol.format.GeoJSON();
var features_BGbatas_desa_7 = format_BGbatas_desa_7.readFeatures(json_BGbatas_desa_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BGbatas_desa_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BGbatas_desa_7.addFeatures(features_BGbatas_desa_7);
var lyr_BGbatas_desa_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BGbatas_desa_7, 
                style: style_BGbatas_desa_7,
                popuplayertitle: 'BG — batas_desa',
                interactive: false,
                title: '<img src="styles/legend/BGbatas_desa_7.png" /> BG — batas_desa'
            });
var format_Bangunan_8 = new ol.format.GeoJSON();
var features_Bangunan_8 = format_Bangunan_8.readFeatures(json_Bangunan_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_8.addFeatures(features_Bangunan_8);
var lyr_Bangunan_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_8, 
                style: style_Bangunan_8,
                popuplayertitle: 'Bangunan',
                interactive: false,
                title: '<img src="styles/legend/Bangunan_8.png" /> Bangunan'
            });
var format_BatasDesa_9 = new ol.format.GeoJSON();
var features_BatasDesa_9 = format_BatasDesa_9.readFeatures(json_BatasDesa_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_9.addFeatures(features_BatasDesa_9);
var lyr_BatasDesa_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_9, 
                style: style_BatasDesa_9,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_9.png" /> Batas Desa'
            });
var format_BatasKecamatan_10 = new ol.format.GeoJSON();
var features_BatasKecamatan_10 = format_BatasKecamatan_10.readFeatures(json_BatasKecamatan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_10.addFeatures(features_BatasKecamatan_10);
var lyr_BatasKecamatan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_10, 
                style: style_BatasKecamatan_10,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_10.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_11 = new ol.format.GeoJSON();
var features_BatasKabupaten_11 = format_BatasKabupaten_11.readFeatures(json_BatasKabupaten_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_11.addFeatures(features_BatasKabupaten_11);
var lyr_BatasKabupaten_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_11, 
                style: style_BatasKabupaten_11,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_11.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_12 = new ol.format.GeoJSON();
var features_BatasProvinsi_12 = format_BatasProvinsi_12.readFeatures(json_BatasProvinsi_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_12.addFeatures(features_BatasProvinsi_12);
var lyr_BatasProvinsi_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_12, 
                style: style_BatasProvinsi_12,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_12.png" /> Batas Provinsi'
            });
var format_TitikPenting_13 = new ol.format.GeoJSON();
var features_TitikPenting_13 = format_TitikPenting_13.readFeatures(json_TitikPenting_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPenting_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPenting_13.addFeatures(features_TitikPenting_13);
var lyr_TitikPenting_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPenting_13, 
                style: style_TitikPenting_13,
                popuplayertitle: 'Titik Penting',
                interactive: true,
    title: 'Titik Penting<br />\
    <img src="styles/legend/TitikPenting_13_0.png" /> BUMDes<br />\
    <img src="styles/legend/TitikPenting_13_1.png" /> GKI Elim<br />\
    <img src="styles/legend/TitikPenting_13_2.png" /> Kali<br />\
    <img src="styles/legend/TitikPenting_13_3.png" /> Kantor Kampung<br />\
    <img src="styles/legend/TitikPenting_13_4.png" /> Lapangan Voli<br />\
    <img src="styles/legend/TitikPenting_13_5.png" /> Pantai Wisata<br />\
    <img src="styles/legend/TitikPenting_13_6.png" /> PAUD Kasih III<br />\
    <img src="styles/legend/TitikPenting_13_7.png" /> Perpustakaan<br />\
    <img src="styles/legend/TitikPenting_13_8.png" /> Pustu<br />\
    <img src="styles/legend/TitikPenting_13_9.png" /> Rumah Kepala Kampung<br />\
    <img src="styles/legend/TitikPenting_13_10.png" /> Tugu Injil<br />' });

lyr_GoogleSateliteHybrid_0.setVisible(true);lyr_GoogleSatelite_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_GoogleMaps_3.setVisible(true);lyr_CitraDuniaEsri_4.setVisible(true);lyr_PenggunaanLahan_5.setVisible(true);lyr_Jalan_6.setVisible(true);lyr_BGbatas_desa_7.setVisible(true);lyr_Bangunan_8.setVisible(true);lyr_BatasDesa_9.setVisible(true);lyr_BatasKecamatan_10.setVisible(true);lyr_BatasKabupaten_11.setVisible(true);lyr_BatasProvinsi_12.setVisible(true);lyr_TitikPenting_13.setVisible(true);
var layersList = [lyr_GoogleSateliteHybrid_0,lyr_GoogleSatelite_1,lyr_OpenStreetMap_2,lyr_GoogleMaps_3,lyr_CitraDuniaEsri_4,lyr_PenggunaanLahan_5,lyr_Jalan_6,lyr_BGbatas_desa_7,lyr_Bangunan_8,lyr_BatasDesa_9,lyr_BatasKecamatan_10,lyr_BatasKabupaten_11,lyr_BatasProvinsi_12,lyr_TitikPenting_13];
lyr_PenggunaanLahan_5.set('fieldAliases', {'fid': 'fid', 'Lahan': 'Lahan', });
lyr_Jalan_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'surface': 'surface', 'import': 'import', 'bridge': 'bridge', 'layer': 'layer', 'highway': 'highway', 'man_made': 'man_made', 'boundary': 'boundary', 'admin_level': 'admin_level', 'wikidata': 'wikidata', 'name': 'name', 'natural': 'natural', });
lyr_BGbatas_desa_7.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_Bangunan_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'official_name': 'official_name', 'admin_level': 'admin_level', 'wikipedia': 'wikipedia', 'boundary': 'boundary', 'wikidata': 'wikidata', 'type': 'type', 'population': 'population', 'place': 'place', 'name:zh-Hant': 'name:zh-Hant', 'name:zh-Hans': 'name:zh-Hans', 'name:zh': 'name:zh', 'name:ur': 'name:ur', 'name:uk': 'name:uk', 'name:sr': 'name:sr', 'name:sk': 'name:sk', 'name:sd': 'name:sd', 'name:ru': 'name:ru', 'name:pt': 'name:pt', 'name:pnb': 'name:pnb', 'name:pl': 'name:pl', 'name:nl': 'name:nl', 'name:mzn': 'name:mzn', 'name:ms-Arab': 'name:ms-Arab', 'name:lt': 'name:lt', 'name:kw': 'name:kw', 'name:ku-Arab': 'name:ku-Arab', 'name:ka': 'name:ka', 'name:ja': 'name:ja', 'name:id': 'name:id', 'name:hy': 'name:hy', 'name:hsb': 'name:hsb', 'name:fr': 'name:fr', 'name:fi': 'name:fi', 'name:fa': 'name:fa', 'name:eu': 'name:eu', 'name:es': 'name:es', 'name:en': 'name:en', 'name:de': 'name:de', 'name:cs': 'name:cs', 'name:ckb': 'name:ckb', 'name:br': 'name:br', 'name:ar': 'name:ar', 'name:af': 'name:af', 'name': 'name', 'alt_name:cs': 'alt_name:cs', 'alt_name:ar': 'alt_name:ar', });
lyr_BatasDesa_9.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_11.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_12.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPenting_13.set('fieldAliases', {'NO': 'NO', 'NAMA LOKASI': 'NAMA LOKASI', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'field_5': 'field_5', });
lyr_PenggunaanLahan_5.set('fieldImages', {'fid': '', 'Lahan': '', });
lyr_Jalan_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'surface': '', 'import': '', 'bridge': '', 'layer': '', 'highway': '', 'man_made': '', 'boundary': '', 'admin_level': '', 'wikidata': '', 'name': '', 'natural': '', });
lyr_BGbatas_desa_7.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_Bangunan_8.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'official_name': '', 'admin_level': '', 'wikipedia': '', 'boundary': '', 'wikidata': '', 'type': '', 'population': '', 'place': '', 'name:zh-Hant': '', 'name:zh-Hans': '', 'name:zh': '', 'name:ur': '', 'name:uk': '', 'name:sr': '', 'name:sk': '', 'name:sd': '', 'name:ru': '', 'name:pt': '', 'name:pnb': '', 'name:pl': '', 'name:nl': '', 'name:mzn': '', 'name:ms-Arab': '', 'name:lt': '', 'name:kw': '', 'name:ku-Arab': '', 'name:ka': '', 'name:ja': '', 'name:id': '', 'name:hy': '', 'name:hsb': '', 'name:fr': '', 'name:fi': '', 'name:fa': '', 'name:eu': '', 'name:es': '', 'name:en': '', 'name:de': '', 'name:cs': '', 'name:ckb': '', 'name:br': '', 'name:ar': '', 'name:af': '', 'name': '', 'alt_name:cs': '', 'alt_name:ar': '', });
lyr_BatasDesa_9.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_11.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_12.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPenting_13.set('fieldImages', {'NO': 'Range', 'NAMA LOKASI': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'field_5': 'TextEdit', });
lyr_PenggunaanLahan_5.set('fieldLabels', {'fid': 'no label', 'Lahan': 'inline label - always visible', });
lyr_Jalan_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'surface': 'no label', 'import': 'no label', 'bridge': 'no label', 'layer': 'no label', 'highway': 'no label', 'man_made': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'wikidata': 'no label', 'name': 'no label', 'natural': 'no label', });
lyr_BGbatas_desa_7.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'METADATA': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'UUPP': 'no label', });
lyr_Bangunan_8.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'official_name': 'no label', 'admin_level': 'no label', 'wikipedia': 'no label', 'boundary': 'no label', 'wikidata': 'no label', 'type': 'no label', 'population': 'no label', 'place': 'no label', 'name:zh-Hant': 'no label', 'name:zh-Hans': 'no label', 'name:zh': 'no label', 'name:ur': 'no label', 'name:uk': 'no label', 'name:sr': 'no label', 'name:sk': 'no label', 'name:sd': 'no label', 'name:ru': 'no label', 'name:pt': 'no label', 'name:pnb': 'no label', 'name:pl': 'no label', 'name:nl': 'no label', 'name:mzn': 'no label', 'name:ms-Arab': 'no label', 'name:lt': 'no label', 'name:kw': 'no label', 'name:ku-Arab': 'no label', 'name:ka': 'no label', 'name:ja': 'no label', 'name:id': 'no label', 'name:hy': 'no label', 'name:hsb': 'no label', 'name:fr': 'no label', 'name:fi': 'no label', 'name:fa': 'no label', 'name:eu': 'no label', 'name:es': 'no label', 'name:en': 'no label', 'name:de': 'no label', 'name:cs': 'no label', 'name:ckb': 'no label', 'name:br': 'no label', 'name:ar': 'no label', 'name:af': 'no label', 'name': 'no label', 'alt_name:cs': 'no label', 'alt_name:ar': 'no label', });
lyr_BatasDesa_9.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'hidden field', });
lyr_BatasKecamatan_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_11.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_12.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPenting_13.set('fieldLabels', {'NO': 'hidden field', 'NAMA LOKASI': 'inline label - visible with data', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'field_5': 'hidden field', });
lyr_TitikPenting_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});