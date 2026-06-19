package com.mtgimporter.controller;

import com.mtgimporter.model.ExportRequest;
import com.mtgimporter.service.CsvExportService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/export")
public class ExportController {

    private final CsvExportService csvExportService;

    public ExportController(CsvExportService csvExportService) {
        this.csvExportService = csvExportService;
    }

    @PostMapping("/csv")
    public ResponseEntity<byte[]> exportCsv(@RequestBody ExportRequest request) {
        String csv = csvExportService.generateCsv(request);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType("text/csv"));
        headers.setContentDispositionFormData("attachment", "deckbox_import.csv");

        return ResponseEntity.ok()
                .headers(headers)
                .body(csv.getBytes());
    }
}
