package com.mtgimporter.model;

import java.util.List;

public class ExportRequest {
    private List<CardEntry> cards;

    public List<CardEntry> getCards() { return cards; }
    public void setCards(List<CardEntry> cards) { this.cards = cards; }

    public static class CardEntry {
        private int count;
        private String name;
        private String setName;
        private String collectorNumber;
        private boolean foil;

        public int getCount() { return count; }
        public void setCount(int count) { this.count = count; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getSetName() { return setName; }
        public void setSetName(String setName) { this.setName = setName; }

        public String getCollectorNumber() { return collectorNumber; }
        public void setCollectorNumber(String collectorNumber) { this.collectorNumber = collectorNumber; }

        public boolean isFoil() { return foil; }
        public void setFoil(boolean foil) { this.foil = foil; }
    }
}
