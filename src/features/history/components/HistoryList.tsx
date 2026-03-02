import { listExchangesService } from "@/features/exchange/services/exchangeService";
import HistoryItem from "./HistoryItem";
import { useEffect, useState } from "react";
import type { ApiResponse, PaginationType } from "@/types";
import type { CurrencyExchangeType } from "@/features/exchange/types";
import { Alert, LoadingScreen, Modal } from "@/components/ui";
import Pagination from "@/components/ui/Pagination";
import type { ExchangeStatus } from "@/features/exchange/constants";
import HistoryFilter from "./HistoryFilter";
import { IoEyeOutline } from "react-icons/io5";
import { ExchangeDetails } from "@/features/exchange/components";

export default function HistoryList() {

  // lista de intercambios
  const [currencyExchanges, setCurrencyExchanges] = useState<CurrencyExchangeType[]>([])
  const [loadingHistory, setLoadingHistory] = useState(true)
  const [currencyExchangeSelected, setCurrencyExchangeSelected] = useState<CurrencyExchangeType | null>(null)

  // Filtros
  const [status, setStatus] = useState<ExchangeStatus | "">("")

  // Paginación
  const [pagination, setPagination] = useState<PaginationType | null>(null)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  // Mensajes
  // const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Modal
  const [isOpenModal, setIsOpenModal] = useState(false);


  useEffect(() => {
    const fetchExchanges = async () => {
      try {
        setLoadingHistory(true)

        const response = await listExchangesService({
          page,
          per_page: perPage,
          status: status || undefined
        })

        if (!response.success || !response.data) {
          setErrorMessage(response.message || 'Error al cargar los intercambios')
          return
        }

        setCurrencyExchanges(response.data)

        if (response.meta?.pagination) {
          setPagination(response.meta.pagination)
        }

      } catch (err: any) {
        const apiError = err.response?.data as ApiResponse<null>
        setErrorMessage(apiError?.message || 'Error cargando intercambios')
      } finally {
        setLoadingHistory(false)
      }
    }

    fetchExchanges()
  }, [page, perPage, status])

  const historyShow = async (currencyExchange: CurrencyExchangeType) => {
    setCurrencyExchangeSelected(currencyExchange)
    setIsOpenModal(true)

  }

  if (loadingHistory)
    return <LoadingScreen />

  if (errorMessage)
    return <Alert variant="error" className='mt-6'>{errorMessage}</Alert>

  return (
    <>
      {/* Modal */}
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title="Detalles del intercambio"
        size="md"
      >
        {currencyExchangeSelected && (
          <ExchangeDetails currencyExchange={currencyExchangeSelected} />
        )}

        <div className="flex justify-end gap-2 mt-6">
          <button className="btn btn-primary" onClick={() => setIsOpenModal(false)}>
            Cerrar
          </button>
        </div>
      </Modal>

      {/* Listado */}
      <ul className="list bg-base-100 rounded-box shadow-md">
        <div className="grid grid-cols-12 gap-4 p-3">
          <div className="col-span-12 md:col-span-7 flex items-center justify-center md:justify-start gap-4">
            <HistoryFilter
              value={status}
              onChange={(newStatus) => {
                setPage(1) // resetear paginación
                setStatus(newStatus)
              }}
            />
          </div>
          <div className="col-span-12 md:col-span-5 flex items-center justify-center md:justify-end">
            {pagination && (
              <Pagination
                pagination={pagination}
                onPageChange={(newPage) => setPage(newPage)}
                onPerPageChange={(newPerPage) => {
                  setPage(1)        // resetear a página 1
                  setPerPage(newPerPage)
                }}
              />
            )}
          </div>
        </div>
        {
          currencyExchanges.length === 0 ? (
            <div className="p-5">
              <Alert className='mt-6'>No tienes intercambios realizados</Alert>
            </div>
          ) : (
            currencyExchanges.map(item => (
              <HistoryItem 
                key={item.id} 
                currencyExchange={item} 
                renderActions={(item) => (
                  <button 
                    className="btn btn-square btn-link rounded-full hover:bg-base-200"
                    onClick={() => historyShow(item)}
                    >
                    <IoEyeOutline size={23} />
                  </button>
                )}
              />
            ))
          )
        }

      </ul>
    </>

  )
}
