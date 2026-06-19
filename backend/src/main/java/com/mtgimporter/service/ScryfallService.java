package com.mtgimporter.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class ScryfallService {

    private final RestTemplate restTemplate;

    public ScryfallService() {
        RestTemplate rt = new RestTemplate();
        rt.getInterceptors().add((request, body, execution) -> {
            request.getHeaders().set("User-Agent", "MTGImporter/1.0 contact@example.com");
            return execution.execute(request, body);
        });
        this.restTemplate = rt;
    }

    public String search(String query, int page) {
        String url = UriComponentsBuilder
                .fromHttpUrl("https://api.scryfall.com/cards/search")
                .queryParam("q", query)
                .queryParam("page", page)
                .queryParam("order", "set")
                .build()
                .toUriString();

        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        return restTemplate.getForObject(url, String.class);
    }
}
