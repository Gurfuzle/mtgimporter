package com.mtgimporter.service;

import com.mtgimporter.model.ExportRequest;
import org.springframework.stereotype.Service;

import java.io.StringWriter;

@Service
public class CsvExportService {

    private static final String HEADER =
            "Count,Tradelist Count,Name,Edition,Card Number,Condition,Language,Foil," +
            "Signed,Artist Proof,Altered Art,Misprint,Promo,Textless,My Price";

    public String generateCsv(ExportRequest request) {
        StringWriter writer = new StringWriter();
        writer.write(HEADER + "\n");
        for (ExportRequest.CardEntry card : request.getCards()) {
            writer.write(buildRow(card) + "\n");
        }
        return writer.toString();
    }

    private String buildRow(ExportRequest.CardEntry card) {
        return String.join(",",
                String.valueOf(card.getCount()),
                "",
                escapeCsv(card.getName()),
                escapeCsv(card.getSetName()),
                escapeCsv(card.getCollectorNumber()),
                "Near Mint",
                "English",
                card.isFoil() ? "foil" : "",
                "", "", "", "", "", "", ""
        );
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
