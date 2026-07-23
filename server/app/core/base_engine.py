from abc import ABC, abstractmethod


class BaseAutomationEngine(ABC):

    @abstractmethod
    def run_report(self, config: dict) -> dict | None:
        pass


    @abstractmethod
    def close(self):
        pass